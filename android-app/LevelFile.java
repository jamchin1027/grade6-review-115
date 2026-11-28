package tw.reviewisland.grade6;

import android.content.ContentResolver;
import android.net.Uri;
import org.json.JSONObject;
import org.json.JSONException;
import java.nio.charset.StandardCharsets;
import java.io.*;

final class LevelFile {
    static final String[] SUBJECTS = {"chi", "math", "english", "social", "science"};
    private static final String FORMAT = "review-island-115-final-v1";
    static int[] scores(JSONObject obj) throws JSONException {
        int[] values = new int[SUBJECTS.length];
        for (int i=0; i<values.length; i++) {
            Object raw = obj.get(SUBJECTS[i]);
            if (!(raw instanceof Integer) || (Integer)raw < 0 || (Integer)raw > 10) throw new JSONException("score");
            values[i]=(Integer)raw;
        }
        return values;
    }
    static JSONObject encode(int[] values) throws JSONException {
        JSONObject best = new JSONObject();
        int xp = 0;
        for (int i=0; i<values.length; i++) {
            best.put(SUBJECTS[i], values[i]);
            xp += values[i]*8 + (values[i]==10 ? 15 : 0);
        }
        return new JSONObject().put("format",FORMAT).put("best",best).put("xp",xp).put("level",1+xp/100);
    }
    static String read(ContentResolver resolver, Uri uri) throws IOException {
        try (InputStream in = resolver.openInputStream(uri); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            if (in==null) throw new IOException();
            byte[] chunk = new byte[1024];
            for (int n; (n=in.read(chunk))!=-1;) {
                if (out.size()+n>8192) throw new IOException("size");
                out.write(chunk,0,n);
            }
            return out.toString("UTF-8");
        }
    }
    static JSONObject sync(ContentResolver resolver, Uri uri, int[] local, boolean newFile) throws Exception {
        String text = read(resolver,uri);
        JSONObject previous = text.isEmpty() && newFile ? null : new JSONObject(text);
        boolean changed = previous == null;
        if (previous != null) {
            if (!FORMAT.equals(previous.optString("format"))) throw new JSONException("format");
            int[] remote = scores(previous.getJSONObject("best"));
            for (int i=0; i<local.length; i++) {
                changed |= local[i]>remote[i];
                local[i]=Math.max(local[i],remote[i]);
            }
        }
        JSONObject result = encode(local);
        if (changed) {
            try (OutputStream out = resolver.openOutputStream(uri,"wt")) {
                if (out==null) throw new IOException();
                out.write(result.toString().getBytes(StandardCharsets.UTF_8));
            }
        }
        return result;
    }
}
