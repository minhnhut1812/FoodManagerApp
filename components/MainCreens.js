import { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, View, ActivityIndicator, Alert } from 'react-native';
import AddFoods from './AddFood';
import ListFoods from './ListFoods';
import EditFood from './EditFoods';

// ⚙️ ĐỔI URL SANG BACKEND LOCAL (MongoDB)
const API_URL = 'http://192.168.1.16:5000/api/foods';

export default function MainScreen() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingFood, setEditingFood] = useState(null);

  // 🟩 Lấy danh sách thực phẩm
  const fetchFoods = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setFoods(data);
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Không thể tải danh sách thực phẩm');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // 🟩 Thêm thực phẩm
  const addFood = async (food) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(food),
      });
      const newFood = await res.json();
      setFoods((prev) => [...prev, newFood]);
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Không thể thêm thực phẩm');
    }
  };

  // 🟩 Xóa thực phẩm
  const deleteFood = async (id) => {
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    setFoods((prev) => prev.filter((item) => item._id !== id));
  } catch {
    Alert.alert('Lỗi', 'Không thể xóa thực phẩm');
  }
};


  // 🟩 Cập nhật thực phẩm
  const updateFood = async (food) => {
    try {
      const res = await fetch(`${API_URL}/${food._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(food),
      });
      const updated = await res.json();
      setFoods((prev) => prev.map((f) => (f._id === updated._id ? updated : f)));
      setEditingFood(null);
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Không thể cập nhật thực phẩm');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Form thêm thực phẩm */}
        <AddFoods onAdd={addFood} />

        <View style={{ marginTop: 24 }}>
          {loading ? (
            <ActivityIndicator size="large" color="#00A86B" />
          ) : (
            <ListFoods
              data={foods}
              onDelete={deleteFood}
              onRefresh={fetchFoods}
              onEdit={setEditingFood}
            />
          )}
        </View>
      </ScrollView>

      {/* Modal chỉnh sửa */}
      <EditFood
        visible={!!editingFood}
        food={editingFood}
        onClose={() => setEditingFood(null)}
        onSave={updateFood}
      />
    </SafeAreaView>
  );
}
