'use strict'

import { Schema, model } from 'mongoose'

const eventsSchema = new mongoose.Schema(
  {
    uid: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      default: '',
    },
    start: {
      type: Date,
      required: true,
    },
    end: {
      type: Date,
      default: null,
    },
    url: {
      type: String,
      default: '',
    },
  },
  { timestamps: true },
).index({ uid: 1, start: 1 }, { unique: true })

export default model('Events', eventsSchema)
