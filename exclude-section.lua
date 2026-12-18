function Pandoc(doc)
    -- The transcription already contains the full legal title.
    doc.meta.title = nil
    -- The scan link is relative to the website and does not work in a PDF.
    local link = doc.blocks[2]
    if link and link.t == 'Para' and pandoc.utils.stringify(link) == 'Download the original scanned document (PDF)' then
        table.remove(doc.blocks, 2)
    end

    -- Insert the disclaimer at the beginning of the document
    local note = pandoc.Para({
        pandoc.Str("NOTE: These are not the original governing documents, but are generated from transcriptions that may contain errors or slight changes for readability.")
    })
    table.insert(doc.blocks, 1, note)

    return doc
end
