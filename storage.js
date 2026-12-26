// Move pre-BK preferences and saved sessions without overwriting newer data.
(()=>{
  function migrate(area, pairs){
    for(const [oldKey,newKey] of pairs){
      try{
        const old=area.getItem(oldKey);
        if(old===null)continue;
        if(area.getItem(newKey)===null)area.setItem(newKey,old);
        if(area.getItem(newKey)!==null)area.removeItem(oldKey);
      }catch{} // Storage may be unavailable in private browsing.
    }
  }
  try{migrate(localStorage,[
    ['mao_gds_custom_people','bk_custom_people'],
    ['mao_gds_timer_sound','bk_timer_sound'],
    ['mao_gds_game_v8','bk_game_v8'],
    ['mao_gds_game_clock_v8','bk_game_clock_v8'],
    ['mao_gds_appearance','bk_appearance'],
    ['bk_beta_session_v1','bk_session_v1']
  ])}catch{}
  try{migrate(sessionStorage,[
    ['mao_gds_update_setup','bk_update_setup'],
    ['mao_gds_update_attempt','bk_update_attempt']
  ])}catch{}
})();
