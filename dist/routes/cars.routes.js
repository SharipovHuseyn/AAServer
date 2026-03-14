"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const car_service_1 = require("../services/car.service");
const serializer_1 = require("../utils/serializer");
const router = (0, express_1.Router)();
router.get("/", async (req, res) => {
    try {
        const filters = {
            ...req.query,
            page: req.query.page ? Number(req.query.page) : 1,
            limit: req.query.limit ? Number(req.query.limit) : 20,
        };
        const data = await (0, car_service_1.getCars)(filters);
        res.json((0, serializer_1.serializeBigInt)(data));
    }
    catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});
router.get("/:id", async (req, res) => {
    const car = await (0, car_service_1.getCarById)(req.params.id);
    if (!car) {
        return res.status(404).json({ message: "Not found" });
    }
    res.json((0, serializer_1.serializeBigInt)(car));
});
exports.default = router;
