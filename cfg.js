window.CFG={url:'https://ipfgddvaklzxdktfpeta.supabase.co',key:'sb_publishable_59dqS3EuiZgvr2aBhwNGuQ_NNnFkTuP'};
window.chan=code=>supabase.createClient(CFG.url,CFG.key).channel('xmas-trivia-'+code,{config:{broadcast:{self:false}}});
