import { supabase } from "../config/supabase";

const uploadFile = async (file: File) => {
  if (!file) return null;

  const filePath = `${Date.now()}_${file.name}`; // unique filename

  const { data, error } = await supabase.storage
    .from("image_url")
    .upload(filePath, file);

  if (error) throw error;

  const { data: urlData, error: urlError } = supabase.storage
    .from("image_url")
    .getPublicUrl(filePath);

  if (urlError) throw urlError;

  return urlData.publicUrl; 
};

export default uploadFile;
