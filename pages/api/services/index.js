import fs from 'fs'
import path from 'path'
import services from '@/data/db'

export default (req, res) => {
    switch (req.method) {
        case 'GET': {

            const dbPath = path.join(process.cwd(), "data", "db.json")
            const data = fs.readFileSync(dbPath)

            const parsedData = JSON.parse(data)

            res.status(201).json(parsedData.services) 
            break;
        }
        case 'POST': {
            const { title, desc } = req.body

            const dbPath = path.join(process.cwd(), "data", "db.json")
            const data = fs.readFileSync(dbPath)
            const parsedData = JSON.parse(data)
            parsedData.services.push({
                    id: crypto.randomUUID(),
                    title,
                    desc
           })
            const err = fs.writeFileSync(dbPath, JSON.stringify(parsedData))

            if (!err) {

                res.status(201).json({ message: "api services page POST" })
            } else {

                res.status(404).json({ message: "server not found" })
            }

            break;
    }
        case 'PUT': {
       // [id].js
    }
        case 'DELETE': {
        // [id].js
    }

        default: {
        res.json({ message: "api users page GET" })

    }
}
}