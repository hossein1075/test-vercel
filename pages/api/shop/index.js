import supabase from "@/lib/supabase"
import { log } from "console"
import crypto from "crypto"

export default async function handler(req, res) {

  // GET ALL SERVICES
  if (req.method === "GET") {

    const { data, error } = await supabase
      .from("clothe")
      .select("*")

     
       console.log('data =>', data);
      console.log('err =>', error);

    if (error) {
      return res.status(500).json({ error: error.message })
    }

    return res.status(200).json(data)
  }

  // CREATE SERVICE
  if (req.method === "POST") {

    const { title, desc } = req.body

    const { data, error } = await supabase
      .from("clothe")
      .insert([
        {
          id: crypto.randomUUID(),
          title,
          desc
        }
      ])
      .select()

    if (error) {
      return res.status(500).json({ error: error.message })
    }

    return res.status(201).json(data)
  }

  res.status(405).json({ message: "Method Not Allowed" })
}


