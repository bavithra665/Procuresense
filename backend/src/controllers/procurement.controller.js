'use strict'

const prisma = require('../config/db')
const { listProcurements, createProcurement } = require('../services/procurement.service')
const { sendSuccess, sendError } = require('../utils/response')

async function list(req, res, next) {
  try {
    const procurements = await listProcurements(req.user.organizationId, req.query)
    return sendSuccess(res, procurements, 'Procurements fetched')
  } catch (error) {
    next(error)
  }
}

async function create(req, res, next) {
  try {
    const procurement = await createProcurement(req.user.organizationId, req.user.id, req.body)
    return sendSuccess(res, procurement, 'Procurement created', 201)
  } catch (error) {
    next(error)
  }
}

async function getById(req, res, next) {
  try {
    const procurement = await prisma.procurement.findFirst({
      where: { id: req.params.id, organizationId: req.user.organizationId },
      include: { supplier: true, createdBy: true, lineItems: true },
    })
    if (!procurement) {
      return sendError(res, 'Procurement not found', 404)
    }
    return sendSuccess(res, procurement, 'Procurement fetched')
  } catch (error) {
    next(error)
  }
}

module.exports = { list, create, getById }
