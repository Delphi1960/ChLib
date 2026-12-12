/**
 * Тёмная тема библиотеки ChLib.
 * Сбалансированный контраст на нейтральном тёмном фоне (#121418) с синим акцентом (#3B82F6 / #60A5FA).
 */
export const darkTheme = {
    mode: "dark",
    colors: {
        // Основные цвета
        background: "#121418", // Основной тёмный фон
        surface: "#1C1F26", // Фон карточек и списков (List)
        primary: "#3B82F6", // Главный акцент (контрастный синий)
        secondary: "#14B8A6", // Дополнительный акцент (бирюзовый)
        tertiary: "#A78BFA", // Третичный акцент (мягкий фиолетовый)
        text: "#F3F4F6", // Основной текст (мягкий белый)
        secondaryText: "#9CA3AF", // Второстепенный текст / подзаголовки
        itemText: "#E5E7EB", // Текст элементов списков
        itemIcon: "#9CA3AF", // Иконки элементов списков
        icon: "#D1D5DB", // Базовый цвет иконок
        divider: "#2D333B", // Аккуратный разделитель без резкого контраста
        // Кнопки ======================================================
        button: {
            primaryBackground: "#3B82F6", // Заливка основной кнопки (contained)
            activeBackground: "#2563EB", // Нажатое состояние
            normalBackground: "#1E293B", // Фон обычной кнопки
            disabledBackground: "#272B33", // Фон отключённой кнопки
            borderColor: "#3B82F6",
            outlinedBorderColor: "#60A5FA",
            disabledBorderColor: "#374151",
            textColor: "#FFFFFF", // Белый текст на цветных кнопках (в т.ч. ChModal)
            containedTextColor: "#FFFFFF", // Текст contained-кнопки
            outlinedTextColor: "#60A5FA", // Светло-синий текст outlined-кнопки
            textModeTextColor: "#60A5FA", // Светло-синий текст text-кнопки
            disabledTextColor: "#6B7280", // Текст отключённой кнопки
            iconColor: "#60A5FA",
            iconDisabledColor: "#6B7280",
            error: "#EF4444", // Цвет ошибок и Badge по умолчанию
        },
        // Чекбокс и RadioButton =======================================
        checkbox: {
            checkedColor: "#60A5FA", // Активное состояние
            uncheckedColor: "#6B7280", // Неактивное состояние
            disabledColor: "#4B5563", // Отключённое состояние
            labelColor: "#F3F4F6", // Цвет подписи
            borderColor: "#4B5563", // Рамка контейнера
        },
        // Модальное окно ==============================================
        modal: {
            background: "#1C1F26", // Чуть светлее основного фона для глубины
            border: "#2D333B",
            button: {
                ignore: "#4B5563", // Нейтральная кнопка (Игнорировать)
                yes: "#22C55E", // Подтверждение (Да / ОК)
                no: "#EF4444", // Отмена / Удаление (Нет)
                text: "#F3F4F6", // Заголовок и текст сообщения в модалке
            },
        },
        // Поле ввода (Input) ==========================================
        input: {
            border: "#374151",
            background: "#1C1F26",
            text: "#F3F4F6",
            placeholder: "#6B7280",
        },
        // Вкладки (Tabs) ==============================================
        tab: {
            background: "#181B20", // Тёмная панель вкладок
            activeItemBackground: "#3B82F61F", // Мягкая синяя подсветка активной вкладки
            activeItemText: "#60A5FA",
            activeItemIcon: "#60A5FA",
            itemText: "#9CA3AF",
            itemIcon: "#9CA3AF",
            viewItem: "#2D333B",
        },
        // Слайдер (Slider) ============================================
        slider: {
            activeColor: "#60A5FA",
            inactiveColor: "#374151",
            thumbColor: "#F9FAFB",
        },
        // Прогресс-бар (ProgressBar) ==================================
        progress: {
            activeColor: "#60A5FA",
            secondaryActiveColor: "#3B82F6",
            inactiveColor: "#2D333B",
        },
        // Переключатель (ButtonSwitch) ================================
        buttonSwitch: {
            colorIconOff: "#6B7280",
            colorIconOn: "#60A5FA",
        },
        // Бейдж (Badge) ===============================================
        badge: {
            background: "#EF4444",
            text: "#FFFFFF",
        },
        // Индикатор загрузки (ActivityIndicator) ======================
        activityIndicator: {
            color: "#60A5FA",
            trackColor: "transparent",
        },
        // Радиокнопка (RadioButton) ===================================
        radioButton: {
            checkedColor: "#60A5FA",
            uncheckedColor: "#6B7280",
            disabledColor: "#4B5563",
            labelColor: "#F3F4F6",
        },
        // Список (List, List.Item, List.Accordion) ====================
        list: {
            background: "#1C1F26",
            border: "#2D333B",
            title: "#F3F4F6",
            description: "#9CA3AF",
            icon: "#D1D5DB",
            chevron: "#9CA3AF",
            sectionTitle: "#9CA3AF",
        },
        // Текст с обводкой (TextStroke) ===============================
        textStroke: {
            strokeColor: "#000000",
            shadowColor: "rgba(0, 0, 0, 0.7)",
        },
        // Нижняя панель и навигация (BottomBar / BottomNavigation) ====
        bottomBar: {
            background: "#181B20",
            border: "#2D333B",
            activeColor: "#60A5FA",
            inactiveColor: "#9CA3AF",
            indicatorBackground: "#3B82F626",
        },
        // Выдвижное нижнее меню (BottomMenu) ==========================
        bottomMenu: {
            background: "#1C1F26",
            border: "#2D333B",
            handle: "#4B5563",
            backdrop: "rgba(0, 0, 0, 0.65)",
            title: "#F3F4F6",
            subtitle: "#9CA3AF",
            itemText: "#F3F4F6",
            itemDescription: "#9CA3AF",
            itemIcon: "#D1D5DB",
            destructive: "#EF4444",
            cancelBackground: "#272B33",
        },
        // Карточка (Card) =============================================
        card: {
            background: "#1C1F26",
            outlinedBackground: "#1C1F26",
            filledBackground: "#232730",
            border: "#2D333B",
            title: "#F3F4F6",
            subtitle: "#9CA3AF",
            content: "#D1D5DB",
        },
        // Градиенты ===================================================
        gradient: {
            colorPrimary: ['#2c373aff', '#3e4137ff', '#3f4e45ff'],
            colorSecondary: ["#1E242B", '#3e4137ff', "#2A323D"],
        },
    },
};
