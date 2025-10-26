// Импортируем все компоненты и темы

import Button from "./components/Button";
import ButtonSwitch from "./components/ButtonSwitch";
import CheckBox from "./components/CheckBox";
import Icon from "./components/Icon";
import Input from "./components/Input";
import ChModal from "./components/ChModal";
import Slider from "./components/Slider";
import Divider from "./components/Divider";
import ProgressBar from "./components/ProgressBar";
import Tab from "./components/tab/Tab";
import TabItem from "./components/tab/TabItem";
import TabView from "./components/tab/TabView";
import TabViewItem from "./components/tab/TabViewItem";

import { ThemeProvider, useTheme } from "./theme/chlibTheme";
import { lightTheme } from "./theme/lightTheme";
import { darkTheme } from "./theme/darkTheme";

// Экспортируем их как именованные члены
export {
  Button,
  ButtonSwitch,
  CheckBox,
  Icon,
  Input,
  ChModal,
  Slider,
  Divider,
  ProgressBar,
  Tab,
  TabItem,
  TabView,
  TabViewItem,
  ThemeProvider,
  useTheme,
  lightTheme,
  darkTheme,
};
