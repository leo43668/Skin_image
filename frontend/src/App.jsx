import React, { useState } from 'react'
import axios from 'axios'

export default function App() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const onFileChange = (e) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (f) {
      const url = URL.createObjectURL(f);
      setImagePreview(url);
    } else {
      setImagePreview(null);
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = new FormData();
      if (file) form.append('image', file);
      if (text) form.append('text', text);

      const res = await axios.post('/api/analyze/', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 120000
      });

      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Error: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 820, margin: '40px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>DermoAI (Django + React + Axios)</h1>
      <form onSubmit={onSubmit}>
        <label style={{display:'block',marginBottom:8}}>
          Upload lesion image:
          <input type="file" accept="image/*" onChange={onFileChange} />
        </label>
        {imagePreview && <div style={{marginBottom:12}}><img src={imagePreview} alt="preview" style={{maxWidth:300}}/></div>}
        <label style={{display:'block',marginBottom:8}}>
          Notes (optional):
          <input style={{width:'100%'}} type="text" value={text} onChange={e => setText(e.target.value)} placeholder="additional notes" />
        </label>
        <button type="submit" disabled={loading}>{loading ? 'Analyzing…' : 'Analyze'}</button>
      </form>

      {result && (
        <div style={{ marginTop: 24 }}>
          <h3>Result</h3>
          <pre style={{ background: '#f6f6f6', padding: 12 }}>{JSON.stringify(result.result, null, 2)}</pre>
          <div style={{marginTop:12}}>
            {result.image_url && <div>Uploaded image saved at: <a href={result.image_url} target="_blank" rel="noreferrer">{result.image_url}</a></div>}
            {result.result_url && <div>Analysis JSON saved at: <a href={result.result_url} target="_blank" rel="noreferrer">{result.result_url}</a></div>}
            {result.db_id && <div>Saved record id: {result.db_id}</div>}
          </div>
        </div>
      )}
    </div>
  )
}
