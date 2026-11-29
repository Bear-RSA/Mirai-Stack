import { ImageResponse } from 'next/og';
import fs from 'fs';
import path from 'path';

export const runtime = 'nodejs';

export const size = {
    width: 300,
    height: 300,
};
export const contentType = 'image/png';

export default async function Icon() {
    const logoPath = path.join(process.cwd(), 'public', 'brand', 'logo-mark-transparent.png');
    const src = `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`;

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '64px',
                    backgroundColor: '#0f1011',
                }}
            >
                <img src={src} width={330} height={330} />
            </div>
        ),
        { ...size }
    );
}
