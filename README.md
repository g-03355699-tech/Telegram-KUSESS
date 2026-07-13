KUSESS Telegram Notification System

Version : 1.0

Features

✓ Attendance Monitoring
✓ Telegram Notification
✓ Parent Registration
✓ Dashboard
✓ Logging

Requirements

Google Apps Script
Google Sheets
Telegram Bot
VS Code
clasp

Developer

SM Sains Kuala Selangor

Telegram-KUSESS
│
├── src
│
│   ├── core
│   │      Config.gs
│   │      Constants.gs
│   │      Utils.gs
│   │
│   ├── repositories
│   │      AttendanceRepository.gs
│   │      StatusRepository.gs
│   │      RegistrationRepository.gs
│   │      SettingsRepository.gs
│   │      LogRepository.gs
│   │
│   ├── services
│   │      TelegramService.gs
│   │      AttendanceService.gs
│   │      RegistrationService.gs
│   │
│   ├── controllers
│   │      MonitorController.gs
│   │      TelegramController.gs
│   │
│   ├── tests
│   │      TestAttendance.gs
│   │      TestTelegram.gs
│   │
│   └── Main.gs
│
├── docs
│
├── backup
│
├── README.md
│
└── appsscript.json