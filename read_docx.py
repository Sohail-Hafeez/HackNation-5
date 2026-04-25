import docx2txt
import sys

text = docx2txt.process(sys.argv[1])
with open(sys.argv[2], "w", encoding="utf-8") as f:
    f.write(text)
