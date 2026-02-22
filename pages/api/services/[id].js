import fs from 'fs'
import path from 'path'
import services from '@/data/db'
//http://localhost:3000/api/services/${id}
//http://localhost:3000/api/services/5

export default (req, res) => {
    if (req.method === 'GET') {
        const { id } = req.query

        const dbPath = path.join(process.cwd(), "data", "db.json")
        const data = fs.readFileSync(dbPath)
        const parsedData = JSON.parse(data)
        const service = parsedData.services.find(service => String(service.id) === String(id))

        if (service) {
            return res.status(201).json(service)
        } else {
            return res.status(404).json({ message: "services not found" })
        }

    } else if (req.method === 'DELETE') {
        const { id } = req.query

        const dbPath = path.join(process.cwd(), "data", "db.json")
        const data = fs.readFileSync(dbPath)
        const parsedData = JSON.parse(data)

        const isUser = parsedData.services.some(service => String(service.id) === String(id))

        if (isUser) {
            const newUser = parsedData.services.filter(service => String(service.id) !== String(id))

            const err = fs.writeFileSync(dbPath, JSON.stringify({ ...parsedData, services: newUser }))

            if (!err) {
                return res.status(201).json({ message: 'service removed successfully :))' })
            }
        } else {
            return res.status(404).json({ message: 'service Not Found :))' })
        }
    } else if (req.method === "PUT") {
        const { id } = req.query
        const { title, desc } = req.body

        const dbPath = path.join(process.cwd(), "data", "db.json")
        const data = fs.readFileSync(dbPath)
        const parsedData = JSON.parse(data)

        const isUser = parsedData.services.some(service => String(service.id) === String(id))

        if (isUser) {

            parsedData.services.some(service => {
                if (String(service.id) === String(id)) {
                    service.title = title
                    service.desc = desc

                    return true
                }
            })

            const err = fs.writeFileSync(dbPath, JSON.stringify({ ...parsedData }))

            if (err) {
                // 
            } else {
                return res.status(201).json({ message: "service updated successfully :))" })
            }

        } else {
            return res.status(404).json({ message: "service Not Found" })
        }
    }
}

