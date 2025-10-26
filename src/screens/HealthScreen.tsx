import React, { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  StatusBar,
} from "react-native";
import { LineChart, PieChart } from "react-native-chart-kit";
import { useFocusEffect } from "@react-navigation/native";
import theme from "../config/theme";

const C = theme.colors;
const screenWidth = Dimensions.get("window").width;

export default function HealthScreen() {
  useFocusEffect(
    useCallback(() => {
      StatusBar.setBarStyle("dark-content");
      return () => StatusBar.setBarStyle("light-content");
    }, [])
  );

  const timeLabels = ["12AM", "1:00", "2:00", "3:00", "4:00", "5:00", "6:00", "7:00", "8:00", "9:00", "10:00", "11:00"];

  // === Chart Config cho phong cách "bệnh viện - sáng sạch" ===
  const baseChartConfig = (color: string) => ({
    backgroundColor: "#fff",
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    decimalPlaces: 0,
    color: (opacity = 1) => `${color}`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    strokeWidth: 2,
    propsForBackgroundLines: {
      stroke: "#ccc",
      strokeDasharray: "0",
    },
    propsForDots: {
      r: "6",
      strokeWidth: "6",
      stroke: `${color}30`,
    },
  });

  const heartColor = "#E57373";
  const pressureColor = "#9C27B0";
  const sugarColor = "#FF9800";
  const walkColor = "#1976D2";
  const kcalColor = "#4CAF50";

  const chartData = {
    heart: [70, 20, 30, 25, 30, 35, 35, 25, 35, 25, 35, 25],
    pressure: [65, 18, 28, 22, 65, 18, 28, 22, 65, 18, 28, 22],
    sugar: [68, 16, 29, 24, 65, 18, 28, 22, 65, 18, 28, 22],
    walk: [72, 22, 26, 20, 65, 18, 28, 22, 65, 18, 28, 22],
    kcal: [68, 18, 30, 22, 65, 18, 28, 22, 65, 18, 28, 22],
  };
  
  const pieData = [
    { name: "Chất sơ", population: 60, color: "#005EB8" },
    { name: "Kcal", population: 20, color: "#4CAF50" },
    { name: "Vitamin", population: 15, color: "#FF9800" },
    { name: "Đạm", population: 5, color: "#8E44AD" },
  ].map((d) => ({
    ...d,
    legendFontColor: "#333",
    legendFontSize: 13,
  }));
  
  const chartWidth = Math.max(screenWidth - 48, timeLabels.length * 60);
  const ChartCard = ({ title, value, unit, color, data }: any) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.value}>
        {value} <Text style={styles.unit}>{unit}</Text>
      </Text>
      <Text style={styles.date}>Thứ hai, 20/09/2025</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>

      <LineChart
        data={{
          labels: timeLabels,
          datasets: [{ data, color: () => color }],
        }}
        width={chartWidth}
        height={180}
        chartConfig={baseChartConfig(color)}
        bezier
        style={styles.chart}
        withInnerLines
        withOuterLines
        fromZero
      />
      </ScrollView>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chỉ số sức khỏe</Text>
      </View>

      {/* Tổng quát sức khỏe */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Tổng quát sức khỏe</Text>
        <View style={styles.row}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.label}>Nhịp tim</Text>
          <Text style={[styles.status, { color: "green" }]}>Ổn định</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.label}>Huyết áp</Text>
          <Text style={[styles.status, { color: "red" }]}>Hơi cao</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.dot}>•</Text>
          <Text style={styles.label}>Tổng năng lượng hàng ngày</Text>
          <Text style={[styles.status, { color: "red" }]}>Hơi cao</Text>
        </View>
      </View>

      {/* Các biểu đồ chỉ số */}
      <ChartCard
        title="Nhịp tim"
        value="70"
        unit="BPM"
        color={heartColor}
        data={chartData.heart}
      />

      <ChartCard
        title="Huyết áp"
        value="90"
        unit="mmHg"
        color={pressureColor}
        data={chartData.pressure}
      />

      <ChartCard
        title="Đường huyết"
        value="70"
        unit="mg/DL"
        color={sugarColor}
        data={chartData.sugar}
      />

      <ChartCard
        title="Số km đi bộ"
        value="10"
        unit="km"
        color={walkColor}
        data={chartData.walk}
      />

      <ChartCard
        title="Tổng kcal theo ngày"
        value="10"
        unit="km"
        color={kcalColor}
        data={chartData.kcal}
      />

      {/* Biểu đồ tròn */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Thành phần thức ăn</Text>
        <PieChart
          data={pieData}
          width={screenWidth - 48}
          height={220}
          chartConfig={{
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="10"
          hasLegend={true}
          absolute
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },
  summaryCard: {
    backgroundColor: "#fafafa",
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
    color: "#000",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  dot: { color: "#777", marginRight: 8 },
  label: { flex: 1, color: "#333" },
  status: { fontWeight: "600" },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#000",
    marginBottom: 4,
  },
  value: {
    fontSize: 26,
    fontWeight: "800",
    color: "#000",
    marginTop: 6,
  },
  unit: { fontSize: 14, color: "#777", fontWeight: "600" },
  date: { color: "#888", marginBottom: 4, marginTop: 2 },
  chart: { borderRadius: 12, marginTop: 8 },
});
