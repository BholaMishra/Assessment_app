import React, { useCallback, useEffect, useRef, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import UserCard from '../components/UserCard';
import { getUsersApi } from '../../services/api';
import { clearSession } from '../../storage/aouthStorage';

const PAGE_SIZE = 10;

const UsersScreen = ({ onLogout }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState('');

  const startRef = useRef(0);
  const loadingRef = useRef(false);
  const hasMoreRef = useRef(true);

  const loadUsers = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) {
      return;
    }

    loadingRef.current = true;
    setLoading(true);
    setError('');

    try {
      const newUsers = await getUsersApi(startRef.current);

      if (!Array.isArray(newUsers)) {
        throw new Error('Invalid users response.');
      }

      setUsers(previousUsers => [...previousUsers, ...newUsers]);

      startRef.current += PAGE_SIZE;

      if (newUsers.length < PAGE_SIZE) {
        hasMoreRef.current = false;
        setHasMore(false);
      }
    } catch (err) {
      setError(err.message || 'Unable to load users.');
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleLogout = async () => {
    try {
      await clearSession();
      onLogout();
    } catch (error) {
      console.log('Logout error:', error.message);
    }
  };

  const renderFooter = () => {
    if (loading) {
      return (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={{ marginVertical: 20 }}
        />
      );
    }

    if (error) {
      return (
        <TouchableOpacity onPress={loadUsers} style={styles.retryButton}>
          <Text style={styles.retryText}>{error} - Tap to retry</Text>
        </TouchableOpacity>
      );
    }

    if (!hasMore && users.length > 0) {
      return <Text style={styles.endText}>No more users available.</Text>;
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Users List</Text>
          <Text style={styles.subtitle}>{users.length} users loaded</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={users}
        renderItem={({ item }) => <UserCard item={item} />}
        keyExtractor={(item, index) => `${item.name}-${item.city}-${index}`}
        onEndReached={loadUsers}
        onEndReachedThreshold={0.5}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          !loading ? (
            <Text style={styles.emptyText}>{error || 'No users found.'}</Text>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 30,
    marginTop: 20,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  retryButton: {
    padding: 15,
    alignItems: 'center',
  },
  retryText: {
    color: '#2563EB',
    textAlign: 'center',
  },
  endText: {
    textAlign: 'center',
    color: '#9CA3AF',
    padding: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 40,
  },
});

export default UsersScreen;
