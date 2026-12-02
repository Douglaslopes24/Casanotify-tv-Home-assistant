package br.com.casanotify.tv;
import org.json.JSONObject;
/** Saved approval cannot be replaced by a LAN advertisement. */
public final class TvIdentity {
    public static boolean same(JSONObject saved,JSONObject verified){String id=saved.optString("device_id"),pin=saved.optString("tls_fingerprint");return !id.isEmpty()&&pin.matches("[0-9a-f]{64}")&&id.equals(verified.optString("device_id"))&&AuthCrypto.same(pin,verified.optString("tls_fingerprint"));}
    /** Keeps the approved TV identity but drops a key the TV no longer accepts, so the user can pair again with a new code. */
    public static JSONObject withoutCredential(JSONObject saved)throws org.json.JSONException{JSONObject copy=new JSONObject(saved.toString());copy.remove("token");copy.remove("resume_token");return copy;}
    public static boolean sameCredential(JSONObject saved,JSONObject current){return saved!=null&&current!=null&&same(saved,current)&&!saved.optString("token").isEmpty()&&AuthCrypto.same(saved.optString("token"),current.optString("token"));}
}
