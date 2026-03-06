/* eslint-disable linebreak-style */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable react/jsx-filename-extension */

import React, { Component } from 'react';

import Header from 'parts/Header';
import HeroTeam from 'parts/HeroTeam';
import AllTeam from 'parts/AllTeam';
import OtherTeam from 'parts/OtherTeam';  // Import OtherTeam.js
import Footer from 'parts/Footer';
import VideoShowcase from "parts/VideoShowcase";
import Internship from "parts/Internship";

import { TeamMembers, OtherTeamMembers } from 'json/landingPageData';

export default class TeamPage extends Component {
  componentDidMount() {
    window.scrollTo(0, 0);
  }

  render() {
    return (
      <>
        <Header />
        <HeroTeam />
        <AllTeam data={TeamMembers} />
        <VideoShowcase />
        <OtherTeam data={OtherTeamMembers} />  {/* Add OtherTeam component */}
        <Internship />      
        <Footer />
      </>
    );
  }
}
