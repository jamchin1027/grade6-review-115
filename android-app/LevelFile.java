package tw.reviewisland.grade6;

import android.content.ContentResolver;
import android.net.Uri;
import org.json.JSONObject;
import org.json.JSONArray;
import java.util.Iterator;
import java.util.TreeSet;
import java.util.TreeMap;
import java.util.Map;
import java.util.regex.Pattern;
import java.util.regex.Matcher;
import org.json.JSONException;
import java.nio.charset.StandardCharsets;
import java.io.*;

final class LevelFile {
    static final String[] SUBJECTS = {"chi", "math", "english", "social", "science"};
    private static final String LEGACY = "review-island-115-final-v1";
    private static final String YEAR = "review-island-115-year-v2";
    private static final String FORMAT = "review-island-115-unlimited-v3";
    private static final Pattern COUNTER = Pattern.compile("attempt-([a-f0-9]{32})-([1-9][0-9]{0,9})");
    static int[] scores(JSONObject obj) throws JSONException {
        int[] values = new int[SUBJECTS.length];
        for (int i=0; i<values.length; i++) {
            Object raw = obj.get(SUBJECTS[i]);
            if (!(raw instanceof Integer) || (Integer)raw < 0 || (Integer)raw > 10) throw new JSONException("score");
            values[i]=(Integer)raw;
        }
        return values;
    }
    static JSONObject encode(int[] values, JSONObject days) throws JSONException {
        JSONObject best = new JSONObject();
        long xp = 0;
        for (int i=0; i<values.length; i++) {
            best.put(SUBJECTS[i], values[i]);
            xp += values[i]*8 + (values[i]==10 ? 15 : 0);
        }
        for (Iterator<String> it=days.keys(); it.hasNext();) {
            JSONArray entries = days.getJSONArray(it.next());
            for (int i=0;i<entries.length();i++) {
                Matcher counter=COUNTER.matcher(entries.getString(i));
                xp += 4L * (counter.matches() ? Long.parseLong(counter.group(2)) : 1);
            }
        }
        return new JSONObject().put("days",days).put("format",FORMAT).put("best",best).put("xp",xp).put("level",1+xp/100);
    }
    static String read(ContentResolver resolver, Uri uri) throws IOException {
        try (InputStream in = resolver.openInputStream(uri); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            if (in==null) throw new IOException();
            byte[] chunk = new byte[1024];
            for (int n; (n=in.read(chunk))!=-1;) {
                if (out.size()+n>2*1024*1024) throw new IOException("size");
                out.write(chunk,0,n);
            }
            return out.toString("UTF-8");
        }
    }
    private static void mergeDays(JSONObject merged, JSONObject source) throws JSONException {
        for (Iterator<String> dates = source.keys(); dates.hasNext();) {
            String date = dates.next();
            if (!date.matches("[0-9]{4}-[0-9]{2}-[0-9]{2}")) throw new JSONException("date");
            JSONArray incoming = source.getJSONArray(date);
            TreeSet<String> ids = new TreeSet<>();
            TreeMap<String,Long> counts = new TreeMap<>();
            for (JSONArray entries : new JSONArray[]{merged.optJSONArray(date),incoming}) {
                if(entries==null)continue;
                for(int i=0;i<entries.length();i++){
                    String id=entries.getString(i);
                    if(!id.matches("[a-z][a-z0-9-]{0,63}"))throw new JSONException("question id");
                    Matcher counter=COUNTER.matcher(id);
                    if(counter.matches()){
                        String device=counter.group(1);
                        counts.put(device,Math.max(counts.getOrDefault(device,0L),Long.parseLong(counter.group(2))));
                    } else ids.add(id);
                }
            }
            for(Map.Entry<String,Long> entry:counts.entrySet())ids.add("attempt-"+entry.getKey()+"-"+entry.getValue());
            JSONArray combined = new JSONArray(ids);
            merged.put(date,combined);
        }
    }
    static JSONObject reconcile(JSONObject previous, JSONObject local) throws JSONException {
        int[] best = scores(local.getJSONObject("best"));
        JSONObject days = new JSONObject();
        if (previous!=null) {
            String format = previous.getString("format");
            if (FORMAT.equals(format)||YEAR.equals(format)) mergeDays(days,previous.getJSONObject("days"));
            else if (!LEGACY.equals(format)) throw new JSONException("format");
            int[] cloud = scores(previous.getJSONObject("best"));
            for (int i=0;i<best.length;i++) best[i]=Math.max(best[i],cloud[i]);
        }
        mergeDays(days,local.getJSONObject("days"));
        return encode(best,days);
    }
    static JSONObject sync(ContentResolver resolver, Uri uri, JSONObject local, boolean newFile) throws Exception {
        String text=read(resolver,uri);
        JSONObject previous = text.isEmpty() && newFile ? null : new JSONObject(text);
        JSONObject result = reconcile(previous, local);
        if (previous == null || !result.toString().equals(previous.toString())) {
            try (OutputStream out = resolver.openOutputStream(uri,"wt")) {
                if (out==null) throw new IOException();
                out.write(result.toString().getBytes(StandardCharsets.UTF_8));
            }
        }
        return result;
    }
}
