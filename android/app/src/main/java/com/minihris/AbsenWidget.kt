package com.minihris

import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.action.clickable
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.action.actionStartActivity
import androidx.glance.appwidget.provideContent
import androidx.glance.background
import androidx.glance.layout.Alignment
import androidx.glance.layout.Box
import androidx.glance.layout.Column
import androidx.glance.layout.fillMaxSize
import androidx.glance.layout.padding
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle
import androidx.compose.runtime.collectAsState

class AbsenWidget : GlanceAppWidget() {
    override suspend fun provideGlance(context: Context, id: GlanceId) {
        val bukaAbsen = Intent(
            Intent.ACTION_VIEW,
            Uri.parse("minihris://absen"),
            context,
            MainActivity::class.java,
        )

        shiftAktif.value = bacaShift(context)

        provideContent {
            val shift = shiftAktif.collectAsState().value
            val jam = jamSekarang()
            Box(
                modifier = GlanceModifier
                    .fillMaxSize()
                    .background(Color.White)
                    .padding(16.dp)
                    .clickable(actionStartActivity(bukaAbsen)),
                contentAlignment = Alignment.Center,
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    if (shift == null || jam >= shift.selesai) {
                        Text("Belum ada shift")
                    } else {
                        Text(shift.nama, style = TextStyle(fontWeight = FontWeight.Bold))
                        Text("${shift.mulai} sampai ${shift.selesai}")
                        Text(statusShift(shift, jam))
                    }
                }
            }
        }
    }
}