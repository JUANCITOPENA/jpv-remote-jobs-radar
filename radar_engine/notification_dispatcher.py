"""
JPV REMOTE JOBS RADAR - DISPATCHER DE NOTIFICACIONES PUSH MÓVIL
Soporta:
1. Firebase Cloud Messaging (FCM) para App Flutter.
2. Bot de Telegram directo al móvil (Push instantáneo con 1 clic).
"""

import os
import sys
import json
import urllib.request
import urllib.parse

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
CONFIG_FILE = os.path.join(DATA_DIR, "notification_config.json")

def load_config():
    """Carga configuración de notificaciones del usuario"""
    if os.path.exists(CONFIG_FILE):
        try:
            with open(CONFIG_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {
        "telegram_bot_token": "", # Ej: "123456789:ABCdefGHIjk"
        "telegram_chat_id": "",   # Ej: "987654321"
        "fcm_server_key": "",     # Firebase Cloud Messaging
        "min_score_for_push": 85, # Solo notificar Tier S
        "sound_enabled": True
    }

def save_config(config):
    with open(CONFIG_FILE, "w", encoding="utf-8") as f:
        json.dump(config, f, indent=2, ensure_ascii=False)

def send_telegram_alert(job, config):
    """Envía mensaje enriquecido con Markdown al móvil vía Telegram"""
    token = config.get("telegram_bot_token")
    chat_id = config.get("telegram_chat_id")
    
    if not token or not chat_id:
        print("[i] Telegram no configurado aún (opcional para push instantáneo).")
        return False
        
    message = (
        f"🚨 *¡ALERTA DE EMPLEO REMOTO (TIER S)!* 🚨\n\n"
        f"🎯 *Score:* `{job['score']}% Afinidad JPV`\n"
        f"💼 *Puesto:* {job['title']}\n"
        f"🏢 *Empresa:* {job['company']}\n"
        f"💰 *Compensación:* {job['salary']}\n"
        f"🌍 *Ubicación:* {job['location']}\n"
        f"🏷️ *Skills:* {', '.join(job.get('matched_skills', []))}\n\n"
        f"🔗 [POSTULARME AHORA DIRECTAMENTE]({job['url']})\n\n"
        f"🤖 _JPV Career Radar Autonomous Engine_"
    )
    
    url = f"https://api.telegram.org/bot{token}/sendMessage"
    payload = {
        "chat_id": chat_id,
        "text": message,
        "parse_mode": "Markdown",
        "disable_web_page_preview": False
    }
    
    try:
        req = urllib.request.Request(
            url,
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"}
        )
        with urllib.request.urlopen(req, timeout=10) as resp:
            if resp.status == 200:
                print(f"[✓] Notificación Push enviada con éxito al móvil para: {job['title']}")
                return True
    except Exception as e:
        print(f"[!] Error al enviar Telegram Push: {e}")
    return False

def build_fcm_payload(job):
    """Genera el payload canónico para Firebase Cloud Messaging (FCM)"""
    return {
        "notification": {
            "title": f"🔥 {job['badge_label']} ({job['score']}%)",
            "body": f"{job['company']}: {job['title']} | {job['salary']}",
            "sound": "default",
            "click_action": "FLUTTER_NOTIFICATION_CLICK"
        },
        "data": {
            "job_id": job["id"],
            "url": job["url"],
            "score": str(job["score"]),
            "company": job["company"]
        },
        "priority": "high"
    }

if __name__ == "__main__":
    cfg = load_config()
    save_config(cfg)
    print("[✓] Módulo Dispatcher de Notificaciones Móviles inicializado.")
