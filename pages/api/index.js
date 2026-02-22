// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// export default function handler(req, res) {
//   res.status(200).json({ name: "John Doe" });
// }

const handler = (req, res) => {
  return res.json({message: "api home page next js"})
}

export default handler
