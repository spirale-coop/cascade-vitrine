#!/bin/bash
# Envoie un fichier vers un upload Notion créé par notion-create-file-upload.
# Usage : upload.sh <file_upload_id> <fichier> <jeton de l'en-tête authorization, sans "Bearer ">
curl -s -o /dev/null -w "$2 %{http_code}\n" -X POST "https://api.notion.com/v1/mcp/file_uploads/$1/send" \
  -H "authorization: Bearer $3" -F "file=@$2"
