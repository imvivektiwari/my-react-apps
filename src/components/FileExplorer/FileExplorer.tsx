import { Suspense, useState } from 'react'
import files from './files.json'
import RenderFile from './RenderFile'
import './file.css'


export interface File {
    name: string,
    type: 'file' | 'folder'
    content?: string
    children?: File[]
}

const FileExplorer = ({ }) => {
    const [content, setContent] = useState<string>('');

    const formatContent = async (content: string) => {
        return content.split('\n').map((line, index) => <div key={index}>{line}</div>);
    }

    return (
        <div className='file-explorer-container'>
            <RenderFile files={files as File[]} onFileClick={(file) => setContent(file.content || '')} />
            <div className='file-content'>
                {content && 
                    <Suspense fallback={<div>Loading...</div>}>
                        <pre>{formatContent(content)}</pre>
                    </Suspense>
               }
            </div>
        </div>
    )
}

export default FileExplorer

