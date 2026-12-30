package com.minihris

data class Shift(val nama: String, val mulai: String, val selesai: String)

val shiftContoh = Shift("Shift Pagi", "08.00", "17.00")