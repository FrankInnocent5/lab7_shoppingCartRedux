import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectCartTotalAmount,
  selectCartTotalQuantity,
  selectIsCartEmpty,
  clearCart,
} from '../store/cartSlice';
import CartItem from '../components/CartItem';

const CartScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const items = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotalAmount);
  const totalQty = useSelector(selectCartTotalQuantity);
  const isEmpty = useSelector(selectIsCartEmpty);

  const checkoutHandler = () => {
    Alert.alert(
      'Checkout',
      `Items: ${totalQty}\nTotal: $${totalAmount.toFixed(2)}`
    );
  };

  if (isEmpty) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Your cart is empty</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.btn}>
          <Text style={styles.btnText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CartItem item={item} />}
      />

      <View style={styles.summary}>
        <Text>Total Items: {totalQty}</Text>
        <Text style={styles.total}>Total: ${totalAmount.toFixed(2)}</Text>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => dispatch(clearCart())} style={styles.clear}>
            <Text style={styles.actionText}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={checkoutHandler} style={styles.checkout}>
            <Text style={styles.actionText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { fontSize: 18, marginBottom: 10 },
  btn: { backgroundColor: '#3498db', padding: 10 },
  btnText: { color: 'white' },
  summary: { padding: 16, borderTopWidth: 1 },
  total: { fontWeight: 'bold', marginVertical: 8 },
  actions: { flexDirection: 'row', gap: 10 },
  clear: { backgroundColor: '#e74c3c', flex: 1, padding: 10, alignItems: 'center' },
  checkout: { backgroundColor: '#2ecc71', flex: 1, padding: 10, alignItems: 'center' },
  actionText: { color: 'white', fontWeight: 'bold' },
});

export default CartScreen;
