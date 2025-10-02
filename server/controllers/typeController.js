const { Type } = require('../models/models')
const ApiError = require('../error/ApiError')

class TypeController {

    async create(req, res) {
        const { name } = req.body
        const type = await Type.create({ name })
        return res.json(type)
    }
    async getAll(req, res) {
        const types = await Type.findAll()
        return res.json(types)
    }

    async update(req, res) {
        const { id, name } = req.body
        await Type.update({ name }, { where: { id } })
        return res.json(req.body)
    }

}

module.exports = new TypeController()