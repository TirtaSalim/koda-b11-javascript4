```mermaid

flowchart TD
    A((Mulai)) --> B[/"segitiga = 5"/]
    B --> C["i = 1"]
    C --> D{"i <= tinggi?"}
    D -- "Ya" --> E["pola = '' , j = 1"]
    E --> F{"j <= tinggi - i?"}
    F -- "Ya" --> G["pola += ' '"]
    G --> H["j++"]
    H --> F
    F -- "Tidak" --> I["bintang = 1"]
    I --> J{"bintang <= i?"}
    J -- "Ya" --> K["pola += '* '"]
    K --> L["bintang++"]
    L --> J
    J -- "Tidak" --> M[/pola/]
    M --> N["i++"]
    N --> D
    D -- "Tidak" --> O(((Selesai)))

```