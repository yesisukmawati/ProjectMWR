import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

export default function Mwr() {
  const [lokasi, setLokasi] = useState('');
  const [canAbsen, setCanAbsen] = useState(false);
  const [role, setRole] = useState('admin');
  const [cuti, setCuti] = useState({ jenis: 'Tahunan', mulai: '', selesai: '', alasan: '' });
  const [statusCuti, setStatusCuti] = useState('');
  const [absenStatus, setAbsenStatus] = useState('');
  const [todos, setTodos] = useState([]);
  const [file, setFile] = useState(null);
  const [dokumenList, setDokumenList] = useState([]);

  // PASTIKAN user_id ini = user login dari Supabase Auth
  const user_id = 'df5ce72c-751d-43bd-a8a7-0b38c628ee12';

  const kantorLat = -6.200000;
  const kantorLon = 106.816666;
  const maxDistance = 700;

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setLokasi(`${lat.toFixed(6)}, ${lon.toFixed(6)}`);
        const d = getDistance(lat, lon, kantorLat, kantorLon);
        setCanAbsen(d <= maxDistance);
      });
    }
    fetchTodos();
    fetchDokumen();
  }, []);

  function toRadians(deg) {
    return deg * Math.PI / 180;
  }

  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  async function handleCutiSubmit(e) {
    e.preventDefault();
    const mulai = new Date(cuti.mulai);
    const selesai = new Date(cuti.selesai);
    const hariIni = new Date();
    const durasi = (selesai - mulai) / (1000 * 60 * 60 * 24) + 1;
    const batas = (mulai - hariIni) / (1000 * 60 * 60 * 24);

    if (durasi <= 0 || !cuti.alasan.trim()) {
      setStatusCuti("❌ Form cuti tidak valid.");
    } else if (durasi > 12) {
      setStatusCuti("❌ Maksimal cuti 12 hari.");
    } else if (batas < 2) {
      setStatusCuti("❌ Ajukan minimal H-2.");
    } else {
      const { error } = await supabase.from('cuti').insert({
        user_id, jenis: cuti.jenis, mulai: cuti.mulai, selesai: cuti.selesai, alasan: cuti.alasan
      });
      setStatusCuti(error ? '❌ Gagal' : `✅ Cuti ${durasi} hari diajukan.`);
    }
  }

  async function handleAbsen() {
    if (!canAbsen) return;
    const today = new Date().toISOString().split('T')[0];
    const lat = parseFloat(lokasi.split(',')[0]);
    const lon = parseFloat(lokasi.split(',')[1]);
    const { error } = await supabase.from('absensi').insert({
      user_id, tanggal: today, latitude: lat, longitude: lon
    });
    setAbsenStatus(error ? '❌ Gagal absen' : '✅ Absensi berhasil');
  }

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return;

    const filePath = `dokumen/${Date.now()}_${file.name}`;
    const { error: uploadError } = await supabase.storage.from('dokumen').upload(filePath, file);

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return;
    }

    const { data } = supabase.storage.from('dokumen').getPublicUrl(doc.file_url);
    const publicUrl = urlData?.publicUrl;

    const { error: insertError } = await supabase.from('dokumen').insert({
      judul: file.name,
      file_url: filePath,
      tipe: file.type,
      akses: role,
      uploaded_by: user_id
    });

    if (insertError) {
      console.error('DB insert error:', insertError);
    } else {
      setFile(null);
      fetchDokumen();
    }
  }

  async function fetchTodos() {
    const { data } = await supabase.from('todolist').select('*').eq('user_id', user_id);
    setTodos(data || []);
  }

  async function fetchDokumen() {
    const { data } = await supabase.from('dokumen').select('*').eq('akses', role);
    setDokumenList(data || []);
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-xl font-bold">Sistem HR Terhubung Supabase</h1>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Absensi Lokasi</h2>
        <p>Lokasi Anda: {lokasi}</p>
        <button onClick={handleAbsen} disabled={!canAbsen} className="mt-2 px-4 py-2 bg-green-600 text-white rounded">
          Absen Sekarang
        </button>
        <p>{absenStatus}</p>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Role dan Akses</h2>
        <select value={role} onChange={e => setRole(e.target.value)} className="p-1 border rounded">
          <option value="admin">Admin</option>
          <option value="pusat">Pusat</option>
          <option value="cabang">Cabang</option>
        </select>
      </section>

      {role === 'admin' && (
        <section className="mt-6">
          <h2 className="text-lg font-semibold">Upload Dokumen</h2>
          <form onSubmit={handleUpload}>
            <input type="file" onChange={e => setFile(e.target.files[0])} />
            <button type="submit" className="ml-2 bg-blue-600 text-white px-3 py-1 rounded">Upload</button>
          </form>
        </section>
      )}

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Dokumen Tersedia</h2>
        <ul className="list-disc list-inside">
          {dokumenList.map(doc => {
            const { data } = supabase.storage.from('dokumen').getPublicUrl(doc.file_url);
            return (
              <li key={doc.id}>
                <a href={data.publicUrl} target="_blank" rel="noreferrer">{doc.judul}</a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Pengajuan Cuti</h2>
        <form onSubmit={handleCutiSubmit} className="space-y-2">
          <select value={cuti.jenis} onChange={e => setCuti({ ...cuti, jenis: e.target.value })}>
            <option value="Tahunan">Tahunan</option>
            <option value="Sakit">Sakit</option>
            <option value="Izin">Izin</option>
          </select>
          <input type="date" value={cuti.mulai} onChange={e => setCuti({ ...cuti, mulai: e.target.value })} />
          <input type="date" value={cuti.selesai} onChange={e => setCuti({ ...cuti, selesai: e.target.value })} />
          <textarea placeholder="Alasan" value={cuti.alasan} onChange={e => setCuti({ ...cuti, alasan: e.target.value })} />
          <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded">Ajukan</button>
          <p>{statusCuti}</p>
        </form>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Tugas Anda</h2>
        <ul className="list-disc list-inside">
          {todos.map(t => (
            <li key={t.id}>{t.judul} ({t.status})</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
