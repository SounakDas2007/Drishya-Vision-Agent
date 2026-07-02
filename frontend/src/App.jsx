import { useState } from 'react'

function App() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState('')

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    setFile(selectedFile)
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile))
      setResult('')
    }
  }

  const handleUpload = async () => {
    if (!file) return alert("At first select any Image")
    setLoading(true)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData
      })
      const data = await res.json()
      setResult(data.description || data.error || 'Kuch galat hua')
    } catch (err) {
      setResult('Backend can\'t be connected. Backend is running?')
    }
    setLoading(false)
  }

  return (
    <div style={{padding: '40px', fontFamily: 'system-ui', maxWidth: '700px', margin: '0 auto', textAlign: 'center'}}>
      <h1 style={{color: '#333'}}>Drishya Vision Agent 🔍</h1>
      <p style={{color: '#666'}}>Image upload kar aur Gemini AI se analysis kara</p>

      <div style={{margin: '30px 0', padding: '30px', border: '2px dashed #ddd', borderRadius: '12px'}}>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{marginBottom: '20px'}}
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            style={{maxWidth: '400px', maxHeight: '300px', borderRadius: '8px', margin: '20px auto', display: 'block', boxShadow: '0 4px 8px rgba(0,0,0,0.1)'}}
          />
        )}

        <button
          onClick={handleUpload}
          disabled={loading ||!file}
          style={{
            padding: '12px 30px',
            fontSize: '16px',
            cursor: loading ||!file? 'not-allowed' : 'pointer',
            background: loading ||!file? '#ccc' : '#646cff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            marginTop: '10px',
            fontWeight: 'bold'
          }}
        >
          {loading? 'Analyzing...' : 'Analyze Image'}
        </button>
      </div>

      {result && (
        <div style={{
          marginTop: '30px',
          padding: '20px',
          background: '#f8f9fa',
          borderRadius: '12px',
          textAlign: 'left',
          border: '1px solid #e9ecef'
        }}>
          <h3 style={{marginTop: 0, color: '#333'}}>AI Result:</h3>
          <p style={{whiteSpace: 'pre-wrap', lineHeight: '1.6', color: '#555'}}>{result}</p>
        </div>
      )}
    </div>
  )
}

export default App