#!/usr/bin/env node
const os = require("node:os");
const path = require("node:path");
process.env.ZIGBEE2MQTT_DATA = process.env.ZIGBEE2MQTT_DATA || path.join(process.env.HOME || os.homedir(), ".z2m");
require("./index");
