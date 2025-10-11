import { Headphones, TrendingUp, Users, RefreshCw, Check } from 'lucide-react';

export default function Solution() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-12" style={{ opacity: 1, transform: 'none' }}>
                    <h2 className="text-3xl font-bold mb-4 text-black">
                        Advanced <span className="text-gradient">Agentic AI</span> Solutions
                    </h2>
                    <p className="text-gray-600">
                        AI agents that operate independently to transform every customer interaction in banking and financial services
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div style={{ opacity: 1, transform: 'none' }}>
                        <div className="rounded-lg border bg-card text-card-foreground shadow-sm h-full hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
                            <div className="p-6 pt-6">
                                <div className="text-primary mb-4">
                                    <Headphones className="w-10 h-10 text-blue-500" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3 text-black">AI-Powered Telesales</h3>
                                <p className="text-gray-600 mb-4">
                                    AI agents that independently optimize sales conversations and drive conversions
                                </p>
                                <ul className="text-sm text-gray-600 space-y-2">
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Automated lead qualification</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Self-learning pitch optimization</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Proactive objection handling</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div style={{ opacity: 1, transform: 'none' }}>
                        <div className="rounded-lg border bg-card text-card-foreground shadow-sm h-full hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
                            <div className="p-6 pt-6">
                                <div className="text-primary mb-4">
                                    <TrendingUp className="w-10 h-10 text-blue-500" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3 text-black">Intelligent Collections</h3>
                                <p className="text-gray-600 mb-4">
                                    AI agents that manage collection strategies and customer outreach
                                </p>
                                <ul className="text-sm text-gray-600 space-y-2">
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Define payment models</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Dynamic contact optimization</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Continuous compliance monitoring</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div style={{ opacity: 1, transform: 'none' }}>
                        <div className="rounded-lg border bg-card text-card-foreground shadow-sm h-full hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
                            <div className="p-6 pt-6">
                                <div className="text-primary mb-4">
                                    <Users className="w-10 h-10 text-blue-500" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3 text-black">Smart Customer Service</h3>
                                <p className="text-gray-600 mb-4">
                                    Agentic AI that independently resolves customer issues and improves satisfaction
                                </p>
                                <ul className="text-sm text-gray-600 space-y-2">
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Sentiment analysis</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Self-guided issue resolution</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Adaptive quality optimization</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div style={{ opacity: 1, transform: 'none' }}>
                        <div className="rounded-lg border bg-card text-card-foreground shadow-sm h-full hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
                            <div className="p-6 pt-6">
                                <div className="text-primary mb-4">
                                    <RefreshCw className="w-10 h-10 text-blue-500" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3 text-black">Predictive Renewals</h3>
                                <p className="text-gray-600 mb-4">
                                    AI agents that proactively manage retention and renewal opportunities
                                </p>
                                <ul className="text-sm text-gray-600 space-y-2">
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Predictive churn prevention</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Self-triggered renewal alerts</span>
                                    </li>
                                    <li className="flex items-start">
                                        <Check className="text-green-500 mt-1 mr-2 w-4 h-4 flex-shrink-0" />
                                        <span>Adaptive retention strategies</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-center mt-12" style={{ opacity: 1, transform: 'none' }}>
                    <a href="/contact">
                        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 py-2 bg-primary hover:bg-primary/90 text-white">
                            Explore All Solutions
                        </button>
                    </a>
                </div>
            </div>
        </section>
    )
}