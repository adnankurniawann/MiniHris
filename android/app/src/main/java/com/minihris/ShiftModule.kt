package com.minihris

import com.facebook.react.bridge.ReactApplicationContext

class ShiftModule(private val konteks: ReactApplicationContext) : NativeShiftSpec(konteks) {
    override fun simpanShift(nama: String, mulai: String, selesai: String) {
        tulisShift(konteks, Shift(nama, mulai, selesai))
    }
}