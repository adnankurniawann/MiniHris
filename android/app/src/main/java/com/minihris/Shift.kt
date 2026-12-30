package com.minihris

import android.content.Context
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlinx.coroutines.flow.MutableStateFlow

data class Shift(val nama: String, val mulai: String, val selesai: String)

val shiftContoh = Shift("Shift Pagi", "08.00", "17.00")
val shiftAktif = MutableStateFlow<Shift?>(null)

fun bacaShift(context: Context): Shift? {
    val data = context.getSharedPreferences("shift", Context.MODE_PRIVATE)
    val nama = data.getString("nama", null) ?: return null
    val mulai = data.getString("mulai", null) ?: return null
    val selesai = data.getString("selesai", null) ?: return null
    return Shift(nama, mulai, selesai)
}

fun tulisShift(context: Context, shift: Shift) {
    context.getSharedPreferences("shift", Context.MODE_PRIVATE)
        .edit()
        .putString("nama", shift.nama)
        .putString("mulai", shift.mulai)
        .putString("selesai", shift.selesai)
        .apply()
        shiftAktif.value = shift
}

fun jamSekarang(): String = SimpleDateFormat("HH.mm", Locale.US).format(Date())

fun statusShift(shift: Shift, jam: String): String =
    if (jam < shift.mulai) "Belum mulai" else "Sedang berjalan"
