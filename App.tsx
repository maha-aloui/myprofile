import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import ProfileHeader from './components/ProfileHeader';
import SkillBadge from './components/SkillBadge';
import CustomButton from './components/CustomButton';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('profile');

  const skills = ['React Native', 'JavaScript', 'UI/UX'];

  const handlePress = () => {
    alert('Merci de me suivre!');
  };

  const themeStyles = isDarkMode ? darkTheme : lightTheme;

  const renderProfile = () => (
    <>
      <ProfileHeader isDarkMode={isDarkMode} />
      
      <Text style={[styles.sectionTitle, { color: themeStyles.textColor }]}>
        Compétences
      </Text>
      <View style={styles.skillsContainer}>
        {skills.map((skill, index) => (
          <SkillBadge key={index} title={skill} />
        ))}
      </View>

      <CustomButton title="Suivre" onPress={handlePress} />
    </>
  );

  const renderPortfolio = () => (
    <View style={styles.pageContainer}>
      <Text style={[styles.pageTitle, { color: themeStyles.textColor }]}>
        Portfolio
      </Text>
      <Text style={[styles.pageText, { color: themeStyles.textColor }]}>
        Mes projets et réalisations
      </Text>
    </View>
  );

  const renderContact = () => (
    <View style={styles.pageContainer}>
      <Text style={[styles.pageTitle, { color: themeStyles.textColor }]}>
        Contact
      </Text>
      <Text style={[styles.pageText, { color: themeStyles.textColor }]}>
        Email: maha.aloui@cloudsoftware.tn
      </Text>
      <Text style={[styles.pageText, { color: themeStyles.textColor }]}>
        Téléphone: +216 00 000 000
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: themeStyles.background }]}>
      <View style={[styles.header, { backgroundColor: themeStyles.headerBg }]}>
        <View style={styles.navContainer}>
          <TouchableOpacity onPress={() => setCurrentPage('profile')}>
            <Text style={[styles.navText, currentPage === 'profile' && styles.navActive]}>
              Profil
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCurrentPage('portfolio')}>
            <Text style={[styles.navText, currentPage === 'portfolio' && styles.navActive]}>
              Portfolio
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCurrentPage('contact')}>
            <Text style={[styles.navText, currentPage === 'contact' && styles.navActive]}>
              Contact
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.switchContainer}>
          <Text style={[styles.switchLabel, { color: themeStyles.textColor }]}>
            Mode Sombre
          </Text>
          <Switch
            value={isDarkMode}
            onValueChange={setIsDarkMode}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={isDarkMode ? '#f5dd4b' : '#f4f3f4'}
          />
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {currentPage === 'profile' && renderProfile()}
          {currentPage === 'portfolio' && renderPortfolio()}
          {currentPage === 'contact' && renderContact()}
        </View>
      </ScrollView>
    </View>
  );
}

const lightTheme = {
  background: '#f5f5f5',
  headerBg: '#fff',
  textColor: '#333',
};

const darkTheme = {
  background: '#1a1a1a',
  headerBg: '#2c2c2c',
  textColor: '#fff',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 40,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  navText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  navActive: {
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  switchLabel: {
    fontSize: 14,
    marginRight: 10,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
    marginTop: 10,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  pageContainer: {
    alignItems: 'center',
    width: '100%',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  pageText: {
    fontSize: 16,
    marginBottom: 10,
  },
});