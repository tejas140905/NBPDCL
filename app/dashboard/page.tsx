"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import { useLanguage } from "@/components/language-provider"
import {
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Download,
  BarChart3,
  PieChart,
  Calendar,
  Filter,
  MessageSquare,
  Users,
  Activity,
  Target,
  Loader2,
  RefreshCw
} from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"

export default function DashboardPage() {
  const [feedback, setFeedback] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchFeedbackData = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/db')
      const result = await response.json()
      
      if (result.success) {
        setFeedback(result.data)
        setError(null)
      } else {
        setError(result.error || 'Failed to fetch data')
      }
    } catch (err) {
      setError('Network error occurred')
      console.error('Error fetching feedback:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFeedbackData()
  }, [])

  // Compute all stats from actual feedback data
  const totalFeedback = feedback.length
  const resolvedFeedback = feedback.filter((f) => f.status === "resolved").length
  const pendingFeedback = feedback.filter((f) => f.status === "pending").length
  const inProgressFeedback = feedback.filter((f) => f.status === "in_progress").length
  const highPriority = feedback.filter((f) => f.priority === "high").length
  const mediumPriority = feedback.filter((f) => f.priority === "medium").length
  const lowPriority = feedback.filter((f) => f.priority === "low").length

  // Calculate average resolution time from actual data
  const resolvedItems = feedback.filter(f => f.status === "resolved" && f.resolvedAt && f.createdAt)
  const avgResolutionTime = resolvedItems.length > 0 
    ? resolvedItems.reduce((acc, item) => {
        const created = new Date(item.createdAt)
        const resolved = new Date(item.resolvedAt)
        const hours = (resolved - created) / (1000 * 60 * 60)
        return acc + hours
      }, 0) / resolvedItems.length
    : 0

  // Calculate satisfaction rate from feedback with ratings
  const ratedFeedback = feedback.filter(f => f.rating && f.rating >= 1 && f.rating <= 5)
  const satisfactionRate = ratedFeedback.length > 0
    ? Math.round((ratedFeedback.filter(f => f.rating >= 4).length / ratedFeedback.length) * 100)
    : 0

  // Sort by newest first and show last 5
  const recentFeedback = [...feedback]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  // Generate weekly data from actual feedback timestamps
  const generateWeeklyData = () => {
    const today = new Date()
    const weeklyData = []
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(today.getDate() - i)
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' })
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      
      // Count feedback for this day
      const dayFeedback = feedback.filter(f => {
        const feedbackDate = new Date(f.createdAt)
        return feedbackDate.toDateString() === date.toDateString()
      })
      
      const dayResolved = dayFeedback.filter(f => f.status === 'resolved')
      
      weeklyData.push({
        day: dayName,
        feedback: dayFeedback.length,
        resolved: dayResolved.length,
        date: dateStr
      })
    }
    
    return weeklyData
  }

  const weeklyData = generateWeeklyData()

  // Build category data from feedback
  const categoryCounts = {}
  feedback.forEach((f) => {
    const c = f.category || "Others"
    categoryCounts[c] = (categoryCounts[c] || 0) + 1
  })
  
  const categoryColors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"]
  const categoryData = Object.entries(categoryCounts).map(([name, count], i) => ({
    name,
    value: count,
    color: categoryColors[i % categoryColors.length],
  }))

  // Sentiment analysis data from actual feedback
  const sentimentCounts = { positive: 0, neutral: 0, negative: 0 }
  feedback.forEach((f) => {
    const sentiment = f.aiSentiment || 'neutral'
    if (sentimentCounts.hasOwnProperty(sentiment)) {
      sentimentCounts[sentiment]++
    } else {
      sentimentCounts.neutral++
    }
  })

  const sentimentData = [
    { name: 'Positive', value: sentimentCounts.positive, color: '#10b981' },
    { name: 'Neutral', value: sentimentCounts.neutral, color: '#6b7280' },
    { name: 'Negative', value: sentimentCounts.negative, color: '#ef4444' },
  ].filter(item => item.value > 0) // Only show sentiments that have data

  // Resolution rate data
  const resolutionData = [
    { name: 'Resolved', value: resolvedFeedback, color: '#10b981' },
    { name: 'Pending', value: pendingFeedback, color: '#ef4444' },
    { name: 'In Progress', value: inProgressFeedback, color: '#3b82f6' },
  ].filter(item => item.value > 0) // Only show statuses that have data

  // Calculate trends (you could enhance this by comparing with previous periods)
  const calculateTrend = (current, previous = 0) => {
    if (previous === 0) return { percentage: 0, isUp: true }
    const percentage = Math.round(((current - previous) / previous) * 100)
    return { percentage: Math.abs(percentage), isUp: percentage >= 0 }
  }

  // For now, we'll show basic trends. You can enhance this by storing historical data
  const feedbackTrend = calculateTrend(totalFeedback)
  const resolutionTrend = calculateTrend(resolvedFeedback)
  const timeTrend = calculateTrend(avgResolutionTime, avgResolutionTime * 1.1) // Assuming 10% improvement
  const satisfactionTrend = calculateTrend(satisfactionRate)

  // Utility functions
  const getPriorityColor = (p) =>
    p === "high"
      ? "bg-red-100 text-red-800 border-red-200"
      : p === "medium"
      ? "bg-yellow-100 text-yellow-800 border-yellow-200"
      : p === "low"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-gray-100 text-gray-800 border-gray-200"

  const getStatusColor = (s) =>
    s === "resolved"
      ? "bg-green-100 text-green-800 border-green-200"
      : s === "pending"
      ? "bg-red-100 text-red-800 border-red-200"
      : s === "in_progress"
      ? "bg-blue-100 text-blue-800 border-blue-200"
      : "bg-gray-100 text-gray-800 border-gray-200"

  const getSentimentColor = (s) =>
    s === "positive"
      ? "text-green-600"
      : s === "negative"
      ? "text-red-600"
      : "text-gray-600"

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
              <p className="text-gray-600">Loading dashboard data...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <Header />
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <AlertCircle className="h-8 w-8 mx-auto mb-4 text-red-600" />
              <p className="text-red-600 mb-4">Error: {error}</p>
              <Button onClick={fetchFeedbackData} variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Feedback Dashboard
              </h1>
              <p className="text-gray-600">
                Monitor and analyze customer feedback with AI-powered insights
              </p>
            </div>
            <Button onClick={fetchFeedbackData} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Feedback</p>
                  <p className="text-3xl font-bold text-gray-900">{totalFeedback}</p>
                  {totalFeedback > 0 && (
                    <p className="text-sm text-gray-500 flex items-center mt-2">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      Active submissions
                    </p>
                  )}
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <MessageSquare className="h-8 w-8 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Resolved</p>
                  <p className="text-3xl font-bold text-gray-900">{resolvedFeedback}</p>
                  <p className="text-sm text-green-600 flex items-center mt-2">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    {totalFeedback > 0 ? Math.round((resolvedFeedback / totalFeedback) * 100) : 0}% completion rate
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Avg Resolution Time</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {avgResolutionTime > 0 ? `${Math.round(avgResolutionTime)}h` : 'N/A'}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center mt-2">
                    <Clock className="h-4 w-4 mr-1" />
                    {resolvedItems.length} resolved items
                  </p>
                </div>
                <div className="p-3 bg-orange-100 rounded-full">
                  <Clock className="h-8 w-8 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Satisfaction Rate</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {ratedFeedback.length > 0 ? `${satisfactionRate}%` : 'N/A'}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center mt-2">
                    <Target className="h-4 w-4 mr-1" />
                    {ratedFeedback.length} rated items
                  </p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Trends */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                Weekly Feedback Trends
              </CardTitle>
              <CardDescription>Feedback received vs resolved over the past 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              {weeklyData.some(d => d.feedback > 0) ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                      }} 
                    />
                    <Legend />
                    <Bar dataKey="feedback" fill="#3b82f6" name="Received" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="resolved" fill="#10b981" name="Resolved" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-64 text-gray-500">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No weekly data available</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Sentiment Analysis */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-600" />
                Sentiment Analysis
              </CardTitle>
              <CardDescription>AI-powered sentiment breakdown of feedback</CardDescription>
            </CardHeader>
            <CardContent>
              {sentimentData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={sentimentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {sentimentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb', 
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                      }} 
                    />
                    <Legend />
                  </RechartsPieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-64 text-gray-500">
                  <div className="text-center">
                    <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No sentiment data available</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Category Distribution */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-purple-600" />
                Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryData.slice(0, 5).map((category, index) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-sm font-medium text-gray-700">
                        {category.name}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">
                      {category.value}
                    </span>
                  </div>
                ))}
                {categoryData.length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">No categories available</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Resolution Status */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Resolution Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              {resolutionData.length > 0 ? (
                <ResponsiveContainer width="100%" height={200}>
                  <RechartsPieChart>
                    <Pie
                      data={resolutionData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                    >
                      {resolutionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </RechartsPieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-48 text-gray-500">
                  <div className="text-center">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                    <p className="text-sm">No status data</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Priority Breakdown */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                Priority Levels
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-red-50 border border-red-100">
                  <span className="text-sm font-medium text-red-700">High Priority</span>
                  <span className="text-lg font-bold text-red-900">{highPriority}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 border border-yellow-100">
                  <span className="text-sm font-medium text-yellow-700">Medium Priority</span>
                  <span className="text-lg font-bold text-yellow-900">{mediumPriority}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-100">
                  <span className="text-sm font-medium text-green-700">Low Priority</span>
                  <span className="text-lg font-bold text-green-900">{lowPriority}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Feedback */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Recent Feedback
                </CardTitle>
                <CardDescription>Latest feedback submissions with AI analysis</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentFeedback.length > 0 ? recentFeedback.map((f) => (
                <div key={f.ticketId} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50/50 transition-colors duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-gray-900">{f.title || 'Untitled Feedback'}</h3>
                        {f.priority && (
                          <Badge className={`border ${getPriorityColor(f.priority)}`}>
                            {f.priority}
                          </Badge>
                        )}
                        {f.status && (
                          <Badge className={`border ${getStatusColor(f.status)}`}>
                            {f.status}
                          </Badge>
                        )}
                      </div>
                      {f.customerName && (
                        <p className="text-sm text-gray-600 mb-2">
                          <span className="font-medium">Customer:</span> {f.customerName}
                        </p>
                      )}
                      {f.category && (
                        <p className="text-sm text-gray-600 mb-3">
                          <span className="font-medium">Category:</span> {f.category}
                        </p>
                      )}
                      {f.aiSummary && (
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-md border border-blue-100 mb-3">
                          <p className="text-sm text-gray-700">
                            <span className="font-medium text-blue-800">AI Summary:</span> {f.aiSummary}
                          </p>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        {f.aiSentiment && (
                          <span className={`text-sm font-medium ${getSentimentColor(f.aiSentiment)}`}>
                            Sentiment: {f.aiSentiment}
                          </span>
                        )}
                        <span className="text-xs text-gray-500">
                          {new Date(f.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No feedback data available</p>
                  <p className="text-sm mt-2">Start collecting feedback to see it here</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}