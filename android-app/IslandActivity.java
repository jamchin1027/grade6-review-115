package tw.reviewisland.grade6;

import android.app.*;
import android.content.*;
import android.graphics.Color;
import android.net.*;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import org.json.*;
import java.util.concurrent.*;

public class IslandActivity extends Activity {
    private static final String HOST="jamchin1027.github.io", ROOT="/grade6-review-115/";
    private static final String COURSE="https://"+HOST+ROOT+"?tablet=1#final-review";
    private static final int CREATE=11, RESTORE=12;
    private final Handler handler=new Handler(Looper.getMainLooper());
    private final ExecutorService worker=Executors.newSingleThreadExecutor();
    private AppUpdate updater;
    void refreshCourse(){game.setVisibility(View.VISIBLE);cloud.setText("雲端存檔");status.setText("正在更新課程與題庫…");game.loadUrl(COURSE);}
    private WebView game;
    private TextView status;
    private Button cloud;
    private boolean ready, busy, running, newFile, pageError;
    private Uri file;
    private String last="";
    private long nextRead;
    private final Runnable clock=new Runnable(){public void run(){tick();if(running)handler.postDelayed(this,1800);}};

    public void onCreate(Bundle state){
        super.onCreate(state);
        String saved=getPreferences(0).getString("drive",null);
        if(saved!=null){file=Uri.parse(saved); newFile=getPreferences(0).getBoolean("new",false);}
        LinearLayout layout=new LinearLayout(this);layout.setOrientation(1);
        LinearLayout bar=new LinearLayout(this);bar.setGravity(Gravity.CENTER_VERTICAL);bar.setPadding(18,4,10,4);bar.setBackgroundColor(Color.rgb(23,62,54));
        status=new TextView(this);status.setTextColor(Color.WHITE);status.setTextSize(15);
        bar.addView(status,new LinearLayout.LayoutParams(0,-2,1));
        cloud=new Button(this);cloud.setText("雲端存檔");cloud.setOnClickListener(v->menu());bar.addView(cloud);
        Button update=new Button(this);update.setText("更新");bar.addView(update);updater=new AppUpdate(this,update);update.setOnClickListener(v->updater.check());
        layout.addView(bar);game=new WebView(this);layout.addView(game,new LinearLayout.LayoutParams(-1,0,1));setContentView(layout);
        WebSettings s=game.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setCacheMode(WebSettings.LOAD_NO_CACHE);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        game.setWebViewClient(new WebViewClient(){
            public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest req){return !course(req.getUrl());}
            public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest req){
                return allowed(req.getUrl())?null:new WebResourceResponse("text/plain","UTF-8",403,"Blocked",null,null);
            }
            public void onPageStarted(WebView view,String url,android.graphics.Bitmap icon){ready=false;pageError=false;}
            public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){if(r.isForMainFrame())failed();}
            public void onReceivedHttpError(WebView v,WebResourceRequest r,WebResourceResponse e){if(r.isForMainFrame())failed();}
            public void onPageFinished(WebView v,String url){
                if(pageError||!course(Uri.parse(url)))return;
                game.evaluateJavascript("typeof islandReadJourney==='function'",value->{
                    if(!"true".equals(value)){failed();return;}ready=true;last="";nextRead=0;
                    status.setText(file==null?"先連結 Google 雲端硬碟來保存等級":"正在讀取雲端等級…");
                    if(file==null && !getPreferences(0).getBoolean("prompted",false)){getPreferences(0).edit().putBoolean("prompted",true).apply();menu();}else tick();
                });
            }
        });
        status.setText("正在連線到複習小島…");game.loadUrl(COURSE);
    }
    private static boolean allowed(Uri u){return "https".equals(u.getScheme()) && HOST.equals(u.getHost()) && u.getPort()==-1 && u.getPath()!=null && u.getPath().startsWith(ROOT);}
    private static boolean course(Uri u){return allowed(u) && ROOT.equals(u.getPath()) && "1".equals(u.getQueryParameter("tablet"));}
    private void failed(){ready=false;pageError=true;game.setVisibility(View.INVISIBLE);status.setText("課程未載入。連網後點「重新載入」");cloud.setText("重新載入");}
    private void menu(){
        if(pageError){game.setVisibility(View.VISIBLE);cloud.setText("雲端存檔");game.loadUrl(COURSE);return;}
        if(busy)return;
        AlertDialog.Builder d=new AlertDialog.Builder(this).setTitle("雲端等級存檔");
        if(file==null){
            d.setMessage("第一次玩，請在 Google 雲端硬碟建立存檔。換平板時，用同一個 Google 帳號選取原本的檔案。每完成一題都會累積經驗值，連線後自動同步。")
             .setPositiveButton("建立存檔",(a,b)->pick(CREATE)).setNeutralButton("開啟既有存檔",(a,b)->pick(RESTORE));
        }else{
            d.setMessage("五科最佳成績、每日練習紀錄、等級和 XP 會交給 Google 雲端硬碟同步。換機前請等雲端硬碟完成上傳。")
             .setPositiveButton("立即同步",(a,b)->{last="";nextRead=0;tick();}).setNeutralButton("重新選取存檔",(a,b)->pick(RESTORE));
        }
        d.setNegativeButton("關閉",null).show();
    }
    private void pick(int code){
        Intent i=new Intent(code==CREATE?Intent.ACTION_CREATE_DOCUMENT:Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(code==CREATE?"application/json":"*/*");
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_GRANT_WRITE_URI_PERMISSION|Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);
        if(code==CREATE)i.putExtra(Intent.EXTRA_TITLE,"複習小島-期末等級.json");
        startActivityForResult(i,code);
    }
    protected void onActivityResult(int code,int result,Intent intent){
        super.onActivityResult(code,result,intent);if(code==71){updater.afterPermission();return;}if((code!=CREATE && code!=RESTORE)||result!=RESULT_OK||intent==null)return;
        Uri uri=intent.getData();
        if(uri==null||!"com.google.android.apps.docs.storage".equals(uri.getAuthority())){status.setText("請在檔案選擇器左上選 Google 雲端硬碟");return;}
        try{
            getContentResolver().takePersistableUriPermission(uri,Intent.FLAG_GRANT_READ_URI_PERMISSION|Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            file=uri;newFile=code==CREATE;getPreferences(0).edit().putString("drive",uri.toString()).putBoolean("new",newFile).apply();
            last="";nextRead=0;tick();
        }catch(SecurityException e){status.setText("無法寫入這個檔案，請選自己的雲端存檔");}
    }
    private boolean online(){ConnectivityManager cm=getSystemService(ConnectivityManager.class);NetworkCapabilities caps=cm.getNetworkCapabilities(cm.getActiveNetwork());return caps!=null&&caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);}
    private void tick(){
        if(!ready||busy||file==null||!running)return;
        if(!online()){status.setText("等待網路，連線後會再同步");nextRead=0;return;}
        busy=true;
        game.evaluateJavascript("islandReadJourney()",text->{
            if(!ready||isFinishing()||isDestroyed()){busy=false;return;}
            if(text.equals(last)&&SystemClock.elapsedRealtime()<nextRead){busy=false;return;}
            Uri dest=file;boolean create=newFile;status.setText("正在核對雲端存檔…");
            worker.execute(()->{
                try {
                    JSONObject merged=LevelFile.sync(getContentResolver(),dest,new JSONObject(text),create);
                    JSONObject journey=new JSONObject().put("best",merged.getJSONObject("best")).put("days",merged.getJSONObject("days"));long level=merged.getLong("level"),xp=merged.getLong("xp");
                    runOnUiThread(()->{
                        busy=false;if(isDestroyed()||!dest.equals(file))return;
                        last=journey.toString();nextRead=SystemClock.elapsedRealtime()+60000;newFile=false;getPreferences(0).edit().putBoolean("new",false).apply();
                        if(ready){game.evaluateJavascript("islandMergeJourney("+journey+")",null);status.setText("雲端硬碟存檔　Lv."+level+" · "+xp+" XP");}
                    });
                }catch(Exception error){runOnUiThread(()->{busy=false;if(isDestroyed())return; last=text;nextRead=SystemClock.elapsedRealtime()+15000;status.setText("存檔未同步。請檢查網路和選取的雲端檔案");});}
            });
        });
    }
    protected void onResume(){super.onResume();running=true;nextRead=0;handler.post(clock);}
    protected void onPause(){running=false;handler.removeCallbacks(clock);super.onPause();}
    protected void onDestroy(){handler.removeCallbacks(clock);worker.shutdown();super.onDestroy();}
    @Override public void onBackPressed(){if(ready && game.canGoBack())game.goBack();else super.onBackPressed();}
}
