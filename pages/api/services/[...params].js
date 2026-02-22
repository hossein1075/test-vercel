export default (req, res) => {
    const {params} = req.query

    console.log(params);

    return res.status(201).json({message: "test slug api next"})
    
}