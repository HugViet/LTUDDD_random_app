import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  Keyboard,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

export default function App() {
  const [items, setItems] = useState([
    { id: "1", label: "Item 1" },
    { id: "2", label: "Item 2" },
    { id: "3", label: "Item 3" },
  ]);
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [lastPickedId, setLastPickedId] = useState(null);
  const [allowDuplicateAdd, setAllowDuplicateAdd] = useState(true);
  const inputRef = useRef(null);

  useEffect(() => {
    if (lastPickedId && !items.some((i) => i.id === lastPickedId)) {
      setResult("");
      setLastPickedId(null);
    }
  }, [items, lastPickedId]);

  const addItem = () => {
    const name = input.trim();
    if (!name) return;

    const dup = items.some((i) => i.label.toLowerCase() === name.toLowerCase());
    if (dup && !allowDuplicateAdd) {
      Alert.alert("Trùng item", "Đang tắt 'Cho phép thêm tên trùng'");
      return;
    }

    setItems((prev) => [...prev, { id: Date.now().toString(), label: name }]);
    setInput("");
    inputRef.current?.focus();
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearAll = () => {
    if (items.length === 0) return;
    Alert.alert(
      "Xóa hết?",
      "Hành động này sẽ xóa toàn bộ danh sách.",
      [
        { text: "Huỷ", style: "cancel" },
        {
          text: "Xóa sạch",
          style: "destructive",
          onPress: () => {
            setItems([]);
            setResult("");
            setLastPickedId(null);
          },
        },
      ]
    );
  };

  const randomPick = () => {
    if (items.length === 0) {
      Alert.alert("Chưa có lựa chọn", "Thêm để random !!!");
      return;
    }
    const idx = Math.floor(Math.random() * items.length);
    const picked = items[idx];
    setResult(picked.label);
    setLastPickedId(picked.id);
    Keyboard.dismiss();
  };

  const deletePicked = () => {
    if (!lastPickedId) return;
    const exists = items.some((i) => i.id === lastPickedId);
    if (!exists) {
      Alert.alert("Không tìm thấy", "Mục vừa chọn đã bị xóa trước đó.");
      setResult("");
      setLastPickedId(null);
      return;
    }
    setItems((prev) => prev.filter((i) => i.id !== lastPickedId));
    setResult("");
    setLastPickedId(null);
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.row}>
      <Text style={styles.index}>{index + 1}.</Text>
      <Text style={styles.label}>{item.label}</Text>
      <Pressable onPress={() => removeItem(item.id)} style={styles.rmBtn}>
        <Text style={styles.rmText}>✕</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>Kết quả</Text>
        <Text style={styles.resultText}>{result || "— Chưa có —"}</Text>

        <View style={styles.btnRow}>
          <Pressable
            onPress={randomPick}
            style={({ pressed }) => [styles.randomBtn, pressed && { opacity: 0.8 }]}
          >
            <Text style={styles.randomText}>Random!</Text>
          </Pressable>

          {result ? (
            <Pressable
              onPress={deletePicked}
              style={({ pressed }) => [styles.delBtn, pressed && { opacity: 0.8 }]}
            >
              <Text style={styles.delText}>Xóa</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <View style={styles.toggleRow}>
        <Text style={styles.toggleLabel}>Cho phép thêm tên trùng</Text>
        <Switch value={allowDuplicateAdd} onValueChange={setAllowDuplicateAdd} />
      </View>

      <View style={styles.addRow}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder="Nhập tên lựa chọn..."
          value={input}
          onChangeText={setInput}
          returnKeyType="done"
          onSubmitEditing={addItem}
        />
        <Pressable
          onPress={addItem}
          disabled={!input.trim()}
          style={[styles.addBtn, !input.trim() && { opacity: 0.5 }]}
        >
          <Text style={styles.addText}>Thêm</Text>
        </Pressable>
      </View>

      <View style={styles.listWrap}>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Danh sách lựa chọn</Text>
          <Pressable
            onPress={clearAll}
            disabled={items.length === 0}
            style={[
              styles.clearBtn,
              items.length === 0 && { opacity: 0.5 },
            ]}
          >
            <Text style={styles.clearText}>Xóa tất cả</Text>
          </Pressable>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={<Text style={styles.empty}>Chưa có gì hết</Text>}
          keyboardShouldPersistTaps="handled"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16, gap: 16 },

  resultBox: {
    marginTop: 25,
    borderRadius: 16,
    padding: 16,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#334155",
    alignItems: "center",
    gap: 12,
  },
  resultTitle: { color: "#94a3b8", fontSize: 14 },
  resultText: { color: "white", fontSize: 28, fontWeight: "700" },

  btnRow: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
  randomBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: "#22c55e",
  },
  randomText: { color: "#052e16", fontSize: 16, fontWeight: "700" },

  delBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: "#ef4444",
  },
  delText: { color: "white", fontSize: 16, fontWeight: "700" },

  toggleRow: {
    width: "100%",
    marginTop: 4,
    marginBottom: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toggleLabel: { color: "#cbd5e1", fontSize: 14 },

  addRow: { flexDirection: "row", gap: 10 },
  input: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  addBtn: {
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#60a5fa",
    justifyContent: "center",
  },
  addText: { color: "#0b1020", fontWeight: "700", fontSize: 16 },

  listWrap: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: "#0b1220",
    borderWidth: 1,
    borderColor: "#334155",
    padding: 12,
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  listTitle: { color: "#cbd5e1", fontWeight: "600", fontSize: 16 },

  clearBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "#f59e0b",
  },
  clearText: { color: "#0b1020", fontWeight: "700" },

  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#334155",
  },
  index: { color: "#94a3b8", width: 28, fontSize: 16 },
  label: { color: "white", fontSize: 16, flex: 1 },
  rmBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#ef4444",
  },
  rmText: { color: "white", fontWeight: "700" },
  empty: { color: "#94a3b8", textAlign: "center", paddingVertical: 12 },
});
