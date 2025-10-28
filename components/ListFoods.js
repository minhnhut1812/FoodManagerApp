import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ListFoods({ data, onDelete, onRefresh, onEdit }) {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.name}>{item.tenThucPham}</Text>
      <Text style={styles.price}>
        {Number(item.gia).toLocaleString()} VND/{item.donVi}
      </Text>
      <Text style={styles.category}>{item.danhMuc}</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.button, styles.editBtn]}
          onPress={() => onEdit(item)}
        >
          <Text style={styles.btnText}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.deleteBtn]}
          onPress={() => onDelete(item._id)}
        >
          <Text style={styles.btnText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="list-circle" size={24} color="#00A86B" />
        <Text style={styles.headerTitle}>Danh sách Thực phẩm</Text>
      </View>
      <Text style={styles.subText}>
        Hiển thị danh sách thực phẩm với chức năng chỉnh sửa và xóa
      </Text>

      <TouchableOpacity onPress={onRefresh} style={styles.refreshBtn}>
        <Ionicons name="refresh" size={18} color="#00A86B" />
        <Text style={{ color: '#00A86B', marginLeft: 4 }}>Làm mới</Text>
      </TouchableOpacity>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => (item.id ? item.id.toString() : index.toString())}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderColor: '#00A86B',
    borderRadius: 12,
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    color: '#003D2B',
  },
  subText: {
    color: '#666',
    marginVertical: 6,
  },
  refreshBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  item: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 10,
    marginVertical: 6,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#003D2B',
  },
  price: {
    color: '#E63946',
    marginVertical: 4,
  },
  category: {
    color: '#00A86B',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  button: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  editBtn: {
    backgroundColor: '#00A86B',
  },
  deleteBtn: {
    backgroundColor: '#E63946',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
