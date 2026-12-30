package com.minihris

import androidx.glance.appwidget.updateAll
import com.facebook.react.bridge.ReactApplicationContext
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class ShiftModule(private val konteks: ReactApplicationContext) : NativeShiftSpec(konteks) {
    override fun simpanShift(nama: String, mulai: String, selesai: String) {
        tulisShift(konteks, Shift(nama, mulai, selesai))
        CoroutineScope(Dispatchers.Default).launch {
            AbsenWidget().updateAll(konteks)
        }
    }
}