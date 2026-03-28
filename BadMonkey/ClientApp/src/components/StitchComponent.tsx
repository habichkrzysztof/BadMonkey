import { useState } from 'react';
import { stitch } from '@google/stitch-sdk';

const StitchComponent = () => {
    const [prompt, setPrompt] = useState('');
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [htmlUrl, setHtmlUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        if (!prompt) return;

        setLoading(true);
        try {
            // Replace 'your-project-id' with a real project ID in a real scenario
            const project = stitch.project("dummy-project-id");
            const screen = await project.generate(prompt);

            const html = await screen.getHtml();
            const screenshot = await screen.getImage();

            setHtmlUrl(html);
            setImageUrl(screenshot);
        } catch (error) {
            console.error("Error generating design with Google Stitch:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px', borderRadius: '8px' }}>
            <h2>Google Stitch UI Generator</h2>
            <div style={{ marginBottom: '10px' }}>
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the UI you want..."
                    style={{ width: '300px', padding: '8px', marginRight: '10px' }}
                />
                <button onClick={handleGenerate} disabled={loading} style={{ padding: '8px 16px' }}>
                    {loading ? 'Generating...' : 'Generate UI'}
                </button>
            </div>

            {imageUrl && (
                <div style={{ marginTop: '20px' }}>
                    <h3>Generated Screenshot:</h3>
                    <img src={imageUrl} alt="Generated UI Screenshot" style={{ maxWidth: '100%', border: '1px solid #eee' }} />
                </div>
            )}

            {htmlUrl && (
                <div style={{ marginTop: '10px' }}>
                    <a href={htmlUrl} target="_blank" rel="noopener noreferrer">Download HTML/CSS</a>
                </div>
            )}
        </div>
    );
};

export default StitchComponent;
