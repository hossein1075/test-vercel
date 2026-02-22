const users = [
    {
        email: "Doug_Sawayn65@gmail.com",
        username: "Dallas78",
        age: 22
    }
]


export default (req, res) => {
    console.log('res =>', req.method);
    switch (req.method) {
        case 'GET': {
            res.json({ message: "api users page GET" })
            break;
        }
        case 'POST': {
            console.log('req body =>', req.body);

            const { email, username, age } = req.body
            users.push({ email, username, age })

            res.json({ message: "api users page POST", data: users })
            break;
        }
        case 'PUT': {
            res.json({ message: "api users page PUT" })
            break;
        }
        case 'DELETE': {
            res.json({ message: "api users page DELETE" })
            break;
        }

        default: {
            res.json({ message: "api users page GET" })

        }
    }

}