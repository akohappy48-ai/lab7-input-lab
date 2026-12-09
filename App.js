import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

const ULAM = [
  { id: "a1", name: "Sisig" },
  { id: "a2", name: "Kare-kare" },
  { id: "a3", name: "Lumpiang Shanghai" },
  { id: "a4", name: "Bulalo" },
  { id: "a5", name: "Pancit Malabon" },
];

export default function App() {
  const [pangalan, setPangalan] = useState("");
  const [edad, setEdad] = useState("");
  const [bilang, setBilang] = useState(0);
  const [madilim, setMadilim] = useState(false);

  // Everything else goes in ListHeaderComponent so the whole screen scrolls as one list.
  const header = (
    <View>
      <Text style={[styles.pamagat, madilim && styles.puti]}>Input Lab</Text>
      <Text style={[styles.sub, madilim && styles.puti]}>Input and Interaction</Text>

      <Text style={[styles.label, madilim && styles.puti]}>Your Name</Text>
      <TextInput
        style={[styles.input, madilim && styles.inputMadilim]}
        value={pangalan}
        onChangeText={setPangalan}
        placeholder="e.g. Karl"
        placeholderTextColor={madilim ? "#a8a29e" : "#78716c"}
        autoCapitalize="words"
        returnKeyType="done"
      />
      <Text style={[styles.bati, madilim && styles.puti]}>
        Hello, {pangalan || "friend"}!
      </Text>

      <Text style={[styles.label, madilim && styles.puti]}>Age</Text>
      <TextInput
        style={[styles.input, madilim && styles.inputMadilim]}
        value={edad}
        onChangeText={setEdad}
        placeholder="How old are you?"
        placeholderTextColor={madilim ? "#a8a29e" : "#78716c"}
        keyboardType="numeric"
        maxLength={3}
      />
      {edad ? (
        <Text style={[styles.edadTeksto, madilim && styles.puti]}>
          Age: {edad} years old
        </Text>
      ) : null}

      <View style={[styles.counterCard, madilim && styles.counterCardMadilim]}>
        <Text style={[styles.label, styles.gitna, madilim && styles.puti]}>
          Counter
        </Text>
        <Text style={[styles.bilangTeksto, madilim && styles.puti]}>{bilang}</Text>
        <View style={styles.pindutanHanay}>
          <View style={styles.btn}>
            <Button
              title="SUBTRACT"
              color="#0f766e"
              onPress={() => setBilang(bilang - 1)}
            />
          </View>
          <View style={styles.btn}>
            <Button
              title="ADD"
              color="#ea580c"
              onPress={() => setBilang(bilang + 1)}
            />
          </View>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.resetBtn,
          { backgroundColor: pressed ? "#f97316" : "#ea580c" },
        ]}
        onPress={() => setBilang(0)}
      >
        <Text style={styles.resetTeksto}>Reset Counter to Zero (Pressable)</Text>
      </Pressable>

      <View style={styles.switchHanay}>
        <Text style={[styles.label, styles.switchLabel, madilim && styles.puti]}>
          Dark Mode
        </Text>
        <Switch
          value={madilim}
          onValueChange={setMadilim}
          trackColor={{ false: "#d6d3d1", true: "#0f766e" }}
          thumbColor="#ffffff"
        />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.alertBtn,
          { opacity: pressed ? 0.6 : 1 },
        ]}
        onPress={() =>
          Alert.alert("Hello!", "You pressed the alert button.", [
            { text: "OK" },
          ])
        }
      >
        <Text style={styles.resetTeksto}>SHOW ALERT</Text>
      </Pressable>

      <Text style={[styles.heading, madilim && styles.puti]}>Favorite Foods</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.screen, madilim && styles.screenMadilim]}>
      <StatusBar style={madilim ? "light" : "dark"} />
      <FlatList
        data={ULAM}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={[styles.ulamItem, madilim && styles.ulamItemMadilim]}>
            <Text style={[styles.badge, madilim && styles.badgeMadilim]}>
              {index + 1}
            </Text>
            <Text style={[styles.ulamTeksto, madilim && styles.puti]}>
              {item.name}
            </Text>
          </View>
        )}
        ListHeaderComponent={header}
        contentContainerStyle={styles.listNilalaman}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff7ed",
  },
  screenMadilim: {
    backgroundColor: "#1c1917",
  },
  listNilalaman: {
    padding: 20,
  },
  pamagat: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#431407",
  },
  sub: {
    fontSize: 14,
    color: "#9a3412",
    marginBottom: 20,
  },
  puti: {
    color: "#ffffff",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#44403c",
    marginBottom: 6,
  },
  gitna: {
    textAlign: "center",
  },
  input: {
    borderBottomWidth: 2,
    borderBottomColor: "#ea580c",
    paddingVertical: 10,
    paddingHorizontal: 4,
    fontSize: 16,
    color: "#1c1917",
    marginBottom: 14,
  },
  inputMadilim: {
    borderBottomColor: "#2dd4bf",
    color: "#ffffff",
  },
  bati: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#7c2d12",
    marginBottom: 18,
  },
  edadTeksto: {
    fontSize: 14,
    color: "#57534e",
    marginBottom: 18,
  },
  counterCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    elevation: 2,
  },
  counterCardMadilim: {
    backgroundColor: "#292524",
  },
  bilangTeksto: {
    fontSize: 44,
    fontWeight: "bold",
    textAlign: "center",
    color: "#431407",
    marginVertical: 8,
  },
  pindutanHanay: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btn: {
    flex: 0.48,
  },
  resetBtn: {
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  resetTeksto: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 15,
  },
  switchHanay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  switchLabel: {
    marginBottom: 0,
  },
  alertBtn: {
    backgroundColor: "#0f766e",
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: "center",
  },
  heading: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#431407",
    marginTop: 22,
    marginBottom: 10,
  },
  ulamItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  ulamItemMadilim: {
    backgroundColor: "#292524",
  },
  badge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#ffedd5",
    color: "#9a3412",
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "bold",
    marginRight: 12,
    overflow: "hidden",
  },
  badgeMadilim: {
    backgroundColor: "#134e4a",
    color: "#ffffff",
  },
  ulamTeksto: {
    fontSize: 16,
    color: "#292524",
  },
});
