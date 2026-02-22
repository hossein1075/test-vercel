import supabase from "@/lib/supabase"

export default async function handler(req, res) {

  const { id } = req.query

  // GET SINGLE
  if (req.method === "GET") {

    const { data, error } = await supabase
      .from("clothe")
      .select("*")
      .eq("id", id)
      .single()

    if (error) {
      return res.status(404).json({ message: "Service Not Found" })
    }

    return res.status(200).json(data)
  }

  // DELETE
  if (req.method === "DELETE") {

    const { error } = await supabase
      .from("clothe")
      .delete()
      .eq("id", id)

    if (error) {
      return res.status(500).json({ error: error.message })
    }

    return res.status(200).json({ message: "Service deleted successfully" })
  }

  // UPDATE
  if (req.method === "PUT") {

    const { title, desc } = req.body

    const { data, error } = await supabase
      .from("clothe")
      .update({ title, desc })
      .eq("id", id)
      .select()

    if (error) {
      return res.status(500).json({ error: error.message })
    }

    return res.status(200).json(data)
  }

  res.status(405).json({ message: "Method Not Allowed" })
}