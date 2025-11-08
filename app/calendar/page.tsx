'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Clock, Plus, Loader2, CheckCircle2, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/ui/navbar/page';
import Footer from '@/components/ui/footer/page';

interface Event {
    id: string;
    summary: string;
    description?: string;
    start: string;
    end: string;
    attendees?: Array<{ email: string; responseStatus: string }>;
    link?: string;
}

interface BusySlot {
    start: string;
    end: string;
}

export default function CalendarPage() {
    // Force IST timezone
    const IST_TIMEZONE = 'Asia/Kolkata';
    
    const [events, setEvents] = useState<Event[]>([]);
    const [busySlots, setBusySlots] = useState<BusySlot[]>([]);
    const [loading, setLoading] = useState(false);
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const [error, setError] = useState('');
    const [currentMonth, setCurrentMonth] = useState(new Date());

    // Get current date in IST
    const getCurrentISTDate = () => {
        const now = new Date();
        const istDate = new Date(now.toLocaleString('en-US', { timeZone: IST_TIMEZONE }));
        const year = istDate.getFullYear();
        const month = String(istDate.getMonth() + 1).padStart(2, '0');
        const day = String(istDate.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    // Form state
    const [formData, setFormData] = useState({
        summary: '',
        description: '',
        date: getCurrentISTDate(),
        startTime: '09:00',
        endTime: '10:00',
        attendeeEmail: '',
    });

    useEffect(() => {
        fetchEvents();
        fetchBusySlots();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await fetch('/api/calendar/list');
            const data = await response.json();
            setEvents(data.events || []);
        } catch (err) {
            console.error('Failed to fetch events:', err);
        }
    };

    const fetchBusySlots = async () => {
        try {
            const timeMin = new Date();
            timeMin.setDate(timeMin.getDate() - 1);
            const timeMax = new Date();
            timeMax.setDate(timeMax.getDate() + 30);

            const response = await fetch(
                `/api/calendar/freebusy?timeMin=${timeMin.toISOString()}&timeMax=${timeMax.toISOString()}`
            );
            const data = await response.json();
            setBusySlots(data.busy || []);
        } catch (error) {
            console.error('Failed to fetch busy slots:', error);
        }
    };

    const handleBookEvent = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setBookingSuccess(false);

        try {
            // Force IST timezone for all events
            const startDateTime = new Date(`${formData.date}T${formData.startTime}:00`);
            const endDateTime = new Date(`${formData.date}T${formData.endTime}:00`);

            const response = await fetch('/api/calendar/book', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    summary: formData.summary,
                    description: formData.description,
                    start: startDateTime.toISOString(),
                    end: endDateTime.toISOString(),
                    timeZone: IST_TIMEZONE,
                    attendees: formData.attendeeEmail ? [{ email: formData.attendeeEmail }] : [],
                }),
            });

            if (!response.ok) throw new Error('Failed to book event');

            setBookingSuccess(true);
            setFormData({
                summary: '',
                description: '',
                date: getCurrentISTDate(),
                startTime: '09:00',
                endTime: '10:00',
                attendeeEmail: '',
            });

            setTimeout(() => {
                fetchEvents();
                fetchBusySlots();
            }, 500);
        } catch {
            setError('Failed to book event. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    };

    const isBusyDay = (date: Date | null) => {
        if (!date) return false;
        // Format date in IST
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const dateStr = `${year}-${month}-${day}`;
        
        return busySlots.some(slot => {
            const slotDate = new Date(slot.start);
            const slotDateIST = new Date(slotDate.toLocaleString('en-US', { timeZone: IST_TIMEZONE }));
            const slotYear = slotDateIST.getFullYear();
            const slotMonth = String(slotDateIST.getMonth() + 1).padStart(2, '0');
            const slotDay = String(slotDateIST.getDate()).padStart(2, '0');
            const slotDateStr = `${slotYear}-${slotMonth}-${slotDay}`;
            return slotDateStr === dateStr;
        });
    };

    const isToday = (date: Date | null) => {
        if (!date) return false;
        const now = new Date();
        const todayIST = new Date(now.toLocaleString('en-US', { timeZone: IST_TIMEZONE }));
        return date.toDateString() === todayIST.toDateString();
    };

    const formatTime = (dateString: string) => {
        return new Date(dateString).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
            timeZone: IST_TIMEZONE,
        });
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            timeZone: IST_TIMEZONE,
        });
    };

    const monthDays = getDaysInMonth(currentMonth);
    const monthName = currentMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: IST_TIMEZONE });

    return (
        <>
            <Navbar />
            <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* --- Column 1: Booking Form --- */}
                        <div className="lg:col-span-1">
                            {/* Added `h-full` and `flex flex-col` */}
                            <Card className="h-full flex flex-col">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Plus className="h-5 w-5 text-blue-600" />
                                        Book New Event
                                    </CardTitle>
                                    <CardDescription>Schedule a new meeting (Times in IST)</CardDescription>
                                </CardHeader>
                                {/* Added `flex-grow overflow-y-auto` */}
                                <CardContent className="flex-grow overflow-y-auto">
                                    <form onSubmit={handleBookEvent} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="summary">Event Title</Label>
                                            <Input
                                                id="summary"
                                                placeholder="Client Meeting"
                                                value={formData.summary}
                                                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="description">Description</Label>
                                            <Input
                                                id="description"
                                                placeholder="Discuss project details"
                                                value={formData.description}
                                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="date">Date</Label>
                                            <Input
                                                id="date"
                                                type="date"
                                                value={formData.date}
                                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                required
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="startTime">Start Time</Label>
                                                <Input
                                                    id="startTime"
                                                    type="time"
                                                    value={formData.startTime}
                                                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                                    required
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="endTime">End Time</Label>
                                                <Input
                                                    id="endTime"
                                                    type="time"
                                                    value={formData.endTime}
                                                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="attendeeEmail">Attendee Email</Label>
                                            <Input
                                                id="attendeeEmail"
                                                type="email"
                                                placeholder="client@example.com"
                                                value={formData.attendeeEmail}
                                                onChange={(e) => setFormData({ ...formData, attendeeEmail: e.target.value })}
                                                required
                                            />
                                        </div>

                                        {error && (
                                            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 dark:bg-red-950 p-3 rounded-lg">
                                                <XCircle className="h-4 w-4" />
                                                {error}
                                            </div>
                                        )}

                                        {bookingSuccess && (
                                            <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-950 p-3 rounded-lg">
                                                <CheckCircle2 className="h-4 w-4" />
                                                Event booked successfully!
                                            </div>
                                        )}

                                        <Button type="submit" className="w-full bg-blue-500" disabled={loading}>
                                            {loading ? (
                                                <>
                                                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                                    Booking...
                                                </>
                                            ) : (
                                                <>
                                                    <Plus className="h-4 w-4 mr-2" />
                                                    Book Event
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>

                        {/* --- Column 2: Calendar View --- */}
                        <div className="lg:col-span-1">
                            {/* Added `h-full` and `flex flex-col` */}
                            <Card className="h-full flex flex-col">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <CardTitle className="flex items-center gap-2">
                                                <Calendar className="h-5 w-5 text-blue-600" />
                                                {monthName}
                                            </CardTitle>
                                            {/* --- Refined Legend --- */}
                                            <CardDescription className="flex flex-wrap gap-4 pt-3 text-sm">
                                                <span className="flex items-center gap-1.5">
                                                    <span className="w-3 h-3 rounded-full bg-blue-600"></span> Selected
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <span className="w-3 h-3 rounded-full bg-red-200 dark:bg-red-900 border border-red-300"></span> Busy
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <span className="w-3 h-3 rounded-full ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-950"></span> Today
                                                </span>
                                            </CardDescription>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                size="icon-sm"
                                                onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
                                            >
                                                <ChevronLeft className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="icon-sm"
                                                onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
                                            >
                                                <ChevronRight className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>
                                {/* Added `flex-grow overflow-y-auto` */}
                                <CardContent className="flex-grow overflow-y-auto">
                                    <div className="grid grid-cols-7 gap-2 max-w-md mx-auto">
                                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                                            <div key={day} className="text-center font-semibold text-sm text-muted-foreground py-2">
                                                {day}
                                            </div>
                                        ))}
                                        {monthDays.map((day, index) => {
                                            const isBusy = isBusyDay(day);
                                            const today = isToday(day);
                                            // Format date in local timezone (YYYY-MM-DD)
                                            const formatLocalDate = (date: Date | null) => {
                                                if (!date) return '';
                                                const year = date.getFullYear();
                                                const month = String(date.getMonth() + 1).padStart(2, '0');
                                                const day = String(date.getDate()).padStart(2, '0');
                                                return `${year}-${month}-${day}`;
                                            };

                                            return (
                                                <button
                                                    key={index}
                                                    disabled={!day}
                                                    onClick={() => day && setFormData({ ...formData, date: formatLocalDate(day) })}
                                                    className={`
                          aspect-square p-2 rounded-lg text-sm font-medium transition-all
                          ${!day ? 'invisible' : ''}
                          ${today ? 'ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-950' : ''}
                          ${isBusy ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300' : 'hover:bg-blue-50 dark:hover:bg-blue-950'}
                          ${formData.date === formatLocalDate(day) ? 'bg-blue-600 text-white hover:bg-blue-700' : ''}
                        `}
                                                >
                                                    {day?.getDate()}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* --- Column 3: Upcoming Events --- */}
                        <div className="lg:col-span-1">
                            {/* Added `h-full` and `flex flex-col` */}
                            <Card className="h-full flex flex-col">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Clock className="h-5 w-5 text-purple-600" />
                                        Engaged Slots
                                    </CardTitle>
                                    <CardDescription>Your scheduled meetings and appointments (IST)</CardDescription>
                                </CardHeader>
                                {/* Added `flex-grow overflow-y-auto` */}
                                <CardContent className="flex-grow overflow-y-auto">
                                    {events.length === 0 ? (
                                        <div className="text-center py-12 text-muted-foreground">
                                            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                            <p>No upcoming events</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {events.map((event) => (
                                                <div
                                                    key={event.id}
                                                    className="p-4 rounded-lg border  bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                                                >

                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                                        <div className="flex items-center gap-1.5">
                                                            <Calendar className="h-4 w-4" />
                                                            {formatDate(event.start)}
                                                        </div>

                                                        <div className="flex items-center gap-1.5">
                                                            <Clock className="h-4 w-4" />
                                                            {formatTime(event.start)} - {formatTime(event.end)}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}