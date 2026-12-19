import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, FileText, Users, Shield } from 'lucide-react';

const Home = () => {
  return (
    <div className="container">
      {/* Hero Section */}
      <div className="card bg-primary text-white mb-8 rounded-xl">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Improve My City</h1>
          <p className="text-xl mb-6">
            Report civic issues, track their progress, and help make your community better for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/complaints/new" 
              className="btn btn-outline text-white hover:bg-white hover:text-primary"
            >
              Report an Issue
            </Link>
            <Link 
              to="/public" 
              className="btn bg-white text-primary hover:bg-gray-100"
            >
              View Resolved Issues
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="card text-center hover:shadow-lg transition">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="text-blue-600" size={24} />
          </div>
          <h3 className="text-xl font-semibold mb-2">Easy Reporting</h3>
          <p className="text-muted">
            Report issues with photos and precise location in seconds.
          </p>
        </div>

        <div className="card text-center hover:shadow-lg transition">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="text-blue-600" size={24} />
          </div>
          <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
          <p className="text-muted">
            Follow your complaints from submission to resolution.
          </p>
        </div>

        <div className="card text-center hover:shadow-lg transition">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="text-blue-600" size={24} />
          </div>
          <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
          <p className="text-muted">
            Upvote issues to help prioritize community concerns.
          </p>
        </div>

        <div className="card text-center hover:shadow-lg transition">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="text-blue-600" size={24} />
          </div>
          <h3 className="text-xl font-semibold mb-2">Transparent Process</h3>
          <p className="text-muted">
            See exactly how your complaints are being handled.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="card mb-12">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 text-2xl font-bold">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Report</h3>
            <p className="text-muted">
              Submit a complaint with photos and location details.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 text-2xl font-bold">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Track</h3>
            <p className="text-muted">
              Monitor your complaint's progress through the system.
            </p>
          </div>
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 text-2xl font-bold">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Resolve</h3>
            <p className="text-muted">
              See the issue resolved and view before/after photos.
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="card bg-primary text-white text-center rounded-xl">
        <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
        <p className="text-xl mb-6">
          Join thousands of citizens working together to improve our city.
        </p>
        <Link 
          to="/register" 
          className="btn bg-white text-primary hover:bg-gray-100 text-lg"
        >
          Get Started Today
        </Link>
      </div>
    </div>
  );
};

export default Home;