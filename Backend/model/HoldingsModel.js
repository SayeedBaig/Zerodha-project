const {model} = require("mongoose");

const {HoldingsSchema} = require('../schema/HoldingSchema');

const HoldingModel = new model("holding",HoldingsSchema);

module.exports = HoldingModel;