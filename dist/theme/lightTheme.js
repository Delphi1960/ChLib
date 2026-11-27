/**
 * Светлая тема библиотеки ChLib.
 * Единая современная палитра: синий акцент (#2563EB) + чистые нейтральные оттенки.
 */
export const lightTheme = {
    mode: "light",
    colors: {
        // Основные цвета
        background: "#FFFFFF", // Основной фон
        surface: "#FFFFFF", // Фон карточек и списков (List)
        primary: "#2563EB", // Главный акцент (синий)
        secondary: "#0D9488", // Дополнительный акцент (бирюзовый)
        tertiary: "#7C3AED", // Третичный акцент (фиолетовый)
        text: "#111827", // Основной текст (глубокий графит)
        secondaryText: "#6B7280", // Второстепенный текст / подзаголовки
        itemText: "#1F2937", // Текст элементов списков
        itemIcon: "#4B5563", // Иконки элементов списков
        icon: "#4B5563", // Базовый цвет иконок
        divider: "#E5E7EB", // Мягкий разделитель
        // Кнопки ======================================================
        button: {
            primaryBackground: "#2563EB", // Заливка основной кнопки (contained)
            activeBackground: "#1D4ED8", // Затемнение при нажатии
            normalBackground: "#EFF6FF", // Мягкий фон обычной кнопки
            disabledBackground: "#E5E7EB", // Фон отключённой кнопки
            borderColor: "#2563EB",
            outlinedBorderColor: "#2563EB",
            disabledBorderColor: "#D1D5DB",
            textColor: "#FFFFFF", // Белый текст на цветных кнопках (в т.ч. ChModal)
            containedTextColor: "#FFFFFF", // Текст contained-кнопки
            outlinedTextColor: "#2563EB", // Текст outlined-кнопки
            textModeTextColor: "#2563EB", // Текст text-кнопки
            disabledTextColor: "#9CA3AF", // Текст отключённой кнопки
            iconColor: "#2563EB",
            iconDisabledColor: "#9CA3AF",
            error: "#DC2626", // Цвет ошибок и Badge по умолчанию
        },
        // Чекбокс и RadioButton =======================================
        checkbox: {
            checkedColor: "#2563EB", // Активное состояние
            uncheckedColor: "#9CA3AF", // Неактивное состояние
            disabledColor: "#D1D5DB", // Отключённое состояние
            labelColor: "#111827", // Цвет подписи
            borderColor: "#D1D5DB", // Рамка контейнера
        },
        // Модальное окно ==============================================
        modal: {
            background: "#FFFFFF",
            border: "#E5E7EB",
            button: {
                ignore: "#6B7280", // Нейтральная кнопка (Игнорировать)
                yes: "#16A34A", // Подтверждение (Да / ОК)
                no: "#DC2626", // Отмена / Удаление (Нет)
                text: "#111827", // Заголовок и текст сообщения в модалке
            },
        },
        // Поле ввода (Input) ==========================================
        input: {
            border: "#D1D5DB",
            background: "#F9FAFB",
            text: "#111827",
            placeholder: "#9CA3AF",
        },
        // Вкладки (Tabs) ==============================================
        tab: {
            background: "#F8FAFC", // Светлая нейтральная панель вкладок
            activeItemBackground: "#2563EB14", // Лёгкая синяя подсветка активной вкладки
            activeItemText: "#2563EB",
            activeItemIcon: "#2563EB",
            itemText: "#64748B",
            itemIcon: "#64748B",
            viewItem: "#E2E8F0",
        },
        // Слайдер (Slider) ============================================
        slider: {
            activeColor: "#2563EB",
            inactiveColor: "#CBD5E1",
            thumbColor: "#FFFFFF",
        },
        // Прогресс-бар (ProgressBar) ==================================
        progress: {
            activeColor: "#2563EB",
            secondaryActiveColor: "#60A5FA",
            inactiveColor: "#E2E8F0",
        },
        // Переключатель (ButtonSwitch) ================================
        buttonSwitch: {
            colorIconOff: "#9CA3AF",
            colorIconOn: "#2563EB",
        },
        // Бейдж (Badge) ===============================================
        badge: {
            background: "#DC2626",
            text: "#FFFFFF",
        },
        // Градиенты ===================================================
        gradient: {
            colorPrimary: ["#EFF6FF", "#DBEAFE"],
            colorSecondary: ["#F0FDF4", "#DCFCE7"],
        },
    },
};
