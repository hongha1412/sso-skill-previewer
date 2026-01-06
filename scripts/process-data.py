import json
import re

# Paste the collected data here (from browser console: JSON.stringify(GameDataCollector.collectedData))
# This is a placeholder - will be filled with actual data in next step

raw_data = """PASTE_JSON_HERE"""

def clean_vietnamese_text(text):
    """Clean and normalize Vietnamese text"""
    return text.strip()

def generate_skill_id(name_kr):
    """Generate a clean ID from Korean name"""
    if not name_kr:
        return "unknown"
    # Romanize or create simple ID
    return re.sub(r'[^a-z0-9]', '-', name_kr.lower()).strip('-')

def process_collected_data(data):
    """Process the collected data into the format needed for our application"""
    
    regions = [
        {
            "id": "jung-won",
            "name": "Trung Nguyên (중원)",
            "icon": "🏯",
            "description": "Vùng đất trung tâm, nơi các võ phái chính quy tập trung",
            "color": "#3b82f6",
            "gradient": "linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #60a5fa 100%)",
            "classes": []
        },
        {
            "id": "magyo",
            "name": "Ma Giáo (마교)",
            "icon": "😈",
            "description": "Tổ chức ma đạo với sức mạnh hắc ám",
            "color": "#ef4444",
            "gradient": "linear-gradient(135deg, #991b1b 0%, #ef4444 50%, #f87171 100%)",
            "classes": []
        }
    ]
    
    all_skills = {}
    
    # Process each class
    for tab_id, class_data in data['classes'].items():
        faction = class_data['faction']
        
        # Find the corresponding region
        region = next((r for r in regions if r['id'] == faction), None)
        if not region:
            continue
        
        # Build career path
        career_path = {
            "branching": len(class_data.get('jobs', [])) > 1,
            "nodes": []
        }
        
        # Process jobs
        job_levels = {}
        for job in class_data.get('jobs', []):
            level = job['level']
            job_name_kr = job['name']
            
            if level not in job_levels:
                job_levels[level] = []
            
            job_levels[level].append({
                "id": generate_skill_id(job_name_kr),
                "name": job_name_kr,
                "nameKr": job_name_kr,
                "icon": class_data.get('icon', '⚔️'),
                "levelReq": level * 10,  # Rough estimation
                "branch": "main",
                "description": f"Advancement level {level}"
            })
        
        # Build career path nodes
        for level in sorted(job_levels.keys()):
            career_path['nodes'].append({
                "level": level - 1,
                "jobs": job_levels[level]
            })
        
        # Build class object
        class_obj = {
            "id": class_data['id'],
            "name": class_data['name'],
            "nameKr": class_data['nameKr'],
            "icon": class_data['icon'],
            "type": "Cận chiến",  # Default, should be customized
            "description": f"{class_data['name']} class",
            "image": None,
            "careerPath": career_path
        }
        
        region['classes'].append(class_obj)
        
        # Process skills for this class
        for stab_key, skills in class_data.get('skills', {}).items():
            job_id = f"{class_data['id']}-{stab_key}"
            all_skills[job_id] = []
            
            for skill in skills:
                skill_obj = {
                    "id": generate_skill_id(skill.get('name', '')),
                    "name": skill.get('name', ''),
                    "nameKr": skill.get('name', ''),
                    "icon": skill.get('icon', ''),
                    "level": skill.get('level', 1),
                    "weapon": skill.get('weapon', ''),
                    "type": skill.get('type', ''),
                    "description": skill.get('description', '')
                }
                
                # Add video if available
                if skill.get('video'):
                    skill_obj['video'] = skill['video']
                
                all_skills[job_id].append(skill_obj)
    
    return {
        "regions": regions,
        "skills": all_skills
    }

# Note: This script structure is prepared
# Actual execution will happen after pasting the collected JSON data
print("Data processing script ready!")
print("Next: Paste the collected JSON data and process it")
