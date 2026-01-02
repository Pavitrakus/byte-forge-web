import PyPDF2
import json
import re

def extract_participants(pdf_path):
    reader = PyPDF2.PdfReader(pdf_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
        
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    
    participants = []
    
    # Simple state machine to parse the text
    state = "NONE"
    
    # Online Teams mapping:
    # #, REG ID, LEADER, INSTITUTION, PHONE, TEAM NAME, AMT, STATUS
    online_buffer = []
    
    # TOSC mapping:
    # #, REG ID, NAME, CLS, CMS BRANCH, PHONE, AMT, STATUS
    tosc_buffer = []
    
    for line in lines:
        if "EXECRON 1.0 \u0160 ONLINE REGISTRATIONS" in line or "ONLINE REGISTRATIONS" in line:
            state = "ONLINE_HEADER"
            continue
        elif "TOSC / BYTEFORGE REGISTRATIONS" in line:
            state = "TOSC_HEADER"
            continue
            
        if state == "ONLINE_HEADER":
            if line == "STATUS":
                state = "ONLINE_DATA"
                online_buffer = []
        elif state == "TOSC_HEADER":
            if line == "STATUS":
                state = "TOSC_DATA"
                tosc_buffer = []
                
        elif state == "ONLINE_DATA":
            if line == "TOSC / BYTEFORGE REGISTRATIONS":
                state = "TOSC_HEADER"
                continue
            # It's 8 items per row
            online_buffer.append(line)
            if len(online_buffer) == 8:
                # sometimes an extra line gets in if institution is multiline, but let's assume it's clean for now
                if re.match(r'^\d+$', online_buffer[0]):
                    participants.append({
                        "type": "team",
                        "regId": online_buffer[1],
                        "name": online_buffer[2], # Leader name
                        "institution": online_buffer[3],
                        "phone": online_buffer[4],
                        "teamName": online_buffer[5],
                        "amount": online_buffer[6],
                        "status": online_buffer[7]
                    })
                # If the first item isn't a number, it means the previous row had multiline data. 
                # This simple parser might break on multiline, but let's try it.
                # Actually, let's just reset the buffer if the first item isn't a digit.
                if not re.match(r'^\d+$', online_buffer[0]):
                    # Pop the first element and keep reading to resync
                    online_buffer.pop(0)
                else:
                    online_buffer = []
                    
        elif state == "TOSC_DATA":
            tosc_buffer.append(line)
            if len(tosc_buffer) == 8:
                if re.match(r'^\d+$', tosc_buffer[0]):
                    participants.append({
                        "type": "individual",
                        "regId": tosc_buffer[1],
                        "name": tosc_buffer[2],
                        "cls": tosc_buffer[3],
                        "institution": tosc_buffer[4],
                        "phone": tosc_buffer[5],
                        "amount": tosc_buffer[6],
                        "status": tosc_buffer[7]
                    })
                if not re.match(r'^\d+$', tosc_buffer[0]):
                    tosc_buffer.pop(0)
                else:
                    tosc_buffer = []

    # Write to JSON
    with open('src/assets/participants.json', 'w', encoding='utf-8') as f:
        json.dump(participants, f, indent=2)
        
    print(f"Extracted {len(participants)} participants.")

if __name__ == "__main__":
    extract_participants('../images/Execron_ALL_Master (1).pdf')
