package tw.reviewisland.grade6;

import android.content.*;
import android.content.pm.*;
import android.net.Uri;
import android.provider.Settings;
import android.widget.Button;
import android.widget.Toast;
import org.json.JSONObject;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.Locale;

final class AppUpdate {
    private static final String BASE="https://jamchin1027.github.io/grade6-review-115/";
    private final IslandActivity activity;
    private final Button button;
    private boolean waitingPermission;
    AppUpdate(IslandActivity activity,Button button){this.activity=activity;this.button=button;}
    private static void fetch(String name,OutputStream out,int limit) throws IOException {
        HttpURLConnection connection=(HttpURLConnection)new URL(BASE+name+"?fresh="+System.currentTimeMillis()).openConnection();
        connection.setConnectTimeout(12000);connection.setReadTimeout(20000);connection.setUseCaches(false);connection.setInstanceFollowRedirects(false);
        try{
            if(connection.getResponseCode()!=200)throw new IOException("HTTP");
            try(InputStream in=connection.getInputStream()){
                byte[] buf=new byte[8192]; int total=0;
                for(int n;(n=in.read(buf))!=-1;){total+=n;if(total>limit)throw new IOException("size");out.write(buf,0,n);}
            }
        }finally{connection.disconnect();}
    }
    void check(){
        button.setEnabled(false);button.setText("檢查中…");
        new Thread(()->{
            try{
                ByteArrayOutputStream bytes=new ByteArrayOutputStream();fetch("tablet-release.json",bytes,8192);
                JSONObject release=new JSONObject(bytes.toString("UTF-8"));
                PackageManager pm=activity.getPackageManager();PackageInfo current=pm.getPackageInfo(activity.getPackageName(),PackageManager.GET_SIGNATURES);
                if(release.getInt("versionCode")<=current.versionCode){ui(()->activity.refreshCourse());return;}
                File temp=File.createTempFile("tablet-",".part",activity.getCacheDir());
                try{
                    MessageDigest hash=MessageDigest.getInstance("SHA-256");
                    try(OutputStream out=new java.security.DigestOutputStream(new FileOutputStream(temp),hash)){fetch("grade6-tablet.apk",out,20*1024*1024);}
                    StringBuilder digest=new StringBuilder();for(byte b:hash.digest())digest.append(String.format(Locale.ROOT,"%02x",b&255));
                    if(!digest.toString().equalsIgnoreCase(release.getString("sha256")))throw new IOException("hash");
                    File apk=new File(activity.getCacheDir(),"verified-update.apk");if(!temp.renameTo(apk))throw new IOException("rename");
                    PackageInfo next=pm.getPackageArchiveInfo(apk.toString(),PackageManager.GET_SIGNATURES);
                    if(next==null||!current.packageName.equals(next.packageName)||next.versionCode!=release.getInt("versionCode")||!Arrays.equals(current.signatures,next.signatures))throw new IOException("signature");
                    ui(()->install());
                }finally{temp.delete();}
            }catch(Exception error){ui(()->message("更新未完成，請確認網路後再按一次更新。"));}
        }).start();
    }
    private void ui(Runnable action){activity.runOnUiThread(()->{if(activity.isDestroyed()||activity.isFinishing())return;button.setEnabled(true);button.setText("更新");action.run();});}
    private void message(String text){Toast.makeText(activity,text,Toast.LENGTH_LONG).show();}
    private void install(){
        try{
            if(!activity.getPackageManager().canRequestPackageInstalls()){
                waitingPermission=true;
                activity.startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+activity.getPackageName())),71);return;
            }
            activity.startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(UpdateFile.URI,"application/vnd.android.package-archive").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
        }catch(ActivityNotFoundException error){message("請在系統設定允許複習小島安裝更新，再按更新。");}
    }
    void afterPermission(){if(waitingPermission && activity.getPackageManager().canRequestPackageInstalls())install();waitingPermission=false;}
}
