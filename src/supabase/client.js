import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://stcxmsxyvloztjqcqypw.supabase.co";
const supabaseAnonKey = "sb_publishable_TbRUGRkSTbhoo8O30GpAzw_BmbGqLRk";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);