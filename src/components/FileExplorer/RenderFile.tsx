import { useState } from 'react';
import type { File } from './FileExplorer'

const RenderFile = ({ files, onFileClick }: { files: File[]; onFileClick: (file: File) => void }) => {
  const [expanded, setExpanded] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>, file: File) => {
    event.stopPropagation();
    event.preventDefault();
    const target = event.currentTarget;
    const fileType = target.getAttribute('data-filetype');

    if (fileType === 'file') {
      onFileClick(file);
    } else {
      setExpanded(!expanded);
    }
  };

  return (
    <div className='file-explorer'>
      {files.map((file) => {
        if(file.type === 'folder' && file.children) {
            return (
                <div key={file.name} className='folder-container' data-filetype="folder" onClick={(event) => handleClick(event, file)}>
                    <div className='folder'>&#128194; {file.name}</div>
                    {expanded && <RenderFile files={file.children} onFileClick={onFileClick} />}
                </div>
            )
        }
        return <div key={file.name} className='file' data-filetype="file" onClick={(event) => handleClick(event, file)}> &#128196; {file.name}</div>
      })}
    </div>
  )
}

export default RenderFile
