'use strict'

const prisma = require('../config/db')

async function listProcurements(organizationId, filters = {}) {
  return prisma.procurement.findMany({
    where: {
      organizationId,
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.search ? { title: { contains: filters.search, mode: 'insensitive' } } : {}),
    },
    include: { supplier: true, createdBy: true },
    orderBy: { createdAt: 'desc' },
  })
}

async function createProcurement(organizationId, userId, payload) {
  return prisma.procurement.create({
    data: {
      organizationId,
      createdById: userId,
      title: payload.title,
      description: payload.description,
      category: payload.category,
      status: payload.status || 'DRAFT',
      estimatedValue: payload.estimatedValue || 0,
      actualValue: payload.actualValue || 0,
      currency: payload.currency || 'USD',
      requiredBy: payload.requiredBy ? new Date(payload.requiredBy) : null,
      supplierId: payload.supplierId || null,
      aiRecommendation: payload.aiRecommendation || null,
    },
  })
}

module.exports = { listProcurements, createProcurement }
