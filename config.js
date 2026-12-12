// ============================================================
// إعدادات الاتصال بـ Supabase + بيانات الحساب البنكي
// عدّل هذا الملف فقط عند تغيير المشروع أو بيانات الحساب
// ============================================================
window.ITQAN_CONFIG = {
  supabaseUrl: "https://fpjaupjwikaaxehcqprk.supabase.co",
  supabaseAnonKey: "sb_publishable_b_EiVWdAwTJDk-IGufOEBw_AzUMObDT",

  // بيانات الحساب البنكي الرسمي لاتقان — عدّلها ببياناتكم الفعلية
  bank: {
    bankName: "البنك السعودي الفرنسي", // رمز البنك 55 في الآيبان
    accountName: "Itqan Third Business Services",
    iban: "SA82 5500 0000 0R13 0650 0310",
  },

  whatsappSupportNumber: "966569051686", // بدون + أو صفر البداية
};

// ===== دخول موحّد لبوابة إتقان (مبتدأ + صمّام + المتجر) =====
// الجلسة تُحفظ في كوكي على نطاق itqanbs.sa كله، فمن سجّل دخوله في أي منصة يكون داخلاً في البقية، والخروج من أي منصة خروج من الكل.
(function(){
  var DOMAIN = '.itqanbs.sa', P = 'isso_', CH = 3500;
  var onDomain = /(^|\.)itqanbs\.sa$/.test(location.hostname);
  function jar(){ var m = {}; (document.cookie || '').split('; ').forEach(function(c){ var i = c.indexOf('='); if(i > 0) m[c.slice(0, i)] = c.slice(i + 1); }); return m; }
  function nm(k){ return P + String(k).replace(/[^a-z0-9]/gi, '_'); }
  function put(c, persist){ document.cookie = c + '; domain=' + DOMAIN + '; path=/; secure; samesite=lax' + (persist ? '; max-age=2592000' : ''); }
  function cget(k){
    var m = jar(), n = nm(k), cnt = parseInt(m[n + '_n'] || '0', 10), s = '';
    if(!cnt) return null;
    for(var i = 0; i < cnt; i++){ if(m[n + '_' + i] == null) return null; s += m[n + '_' + i]; }
    try{ return decodeURIComponent(s); }catch(e){ return null; }
  }
  function cdel(k){
    var m = jar(), n = nm(k);
    Object.keys(m).forEach(function(x){ if(x === n + '_n' || x.indexOf(n + '_') === 0) document.cookie = x + '=; domain=' + DOMAIN + '; path=/; max-age=0; secure; samesite=lax'; });
  }
  function cset(k, v, persist){
    cdel(k);
    var e = encodeURIComponent(v), parts = [];
    for(var i = 0; i < e.length; i += CH) parts.push(e.slice(i, i + CH));
    parts.forEach(function(p, i){ put(nm(k) + '_' + i + '=' + p, persist); });
    put(nm(k) + '_n=' + parts.length, persist);
  }
  var shared = function(k){ return /-auth-token$/.test(k); };
  // local: المخزن المحلي القديم للمنصة (للمفاتيح غير المشتركة، ولنقل الجلسات القديمة مرة واحدة)
  window.itqanSSOStorage = function(local, persistFn){
    local = local || localStorage;
    persistFn = persistFn || function(){ return true; };
    return {
      getItem: function(k){
        if(!onDomain || !shared(k)) { try{ return local.getItem(k); }catch(e){ return null; } }
        var v = cget(k);
        if(v == null){
          // نقل جلسة قديمة محفوظة محلياً إلى الدخول الموحد (للمستخدمين المسجلين قبل التحديث)
          var old = null; try{ old = localStorage.getItem(k) || sessionStorage.getItem(k); }catch(e){}
          if(old && !localStorage.getItem('isso_moved_' + k)){
            cset(k, old, persistFn());
            try{ localStorage.setItem('isso_moved_' + k, '1'); localStorage.removeItem(k); sessionStorage.removeItem(k); }catch(e){}
            return old;
          }
        }
        return v;
      },
      setItem: function(k, v){
        if(!onDomain || !shared(k)) { try{ local.setItem(k, v); }catch(e){} return; }
        cset(k, v, persistFn());
        try{ localStorage.setItem('isso_moved_' + k, '1'); localStorage.removeItem(k); sessionStorage.removeItem(k); }catch(e){}
      },
      removeItem: function(k){
        try{ localStorage.removeItem(k); sessionStorage.removeItem(k); }catch(e){}
        if(onDomain && shared(k)) cdel(k);
      }
    };
  };
})();
