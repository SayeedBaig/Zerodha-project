const {model} = require("mongoose");

const {PositionsSchema} = require('../schema/PositionsSchema');

const AddPositions = new model("position",PositionsSchema);

module.exports = AddPositions;